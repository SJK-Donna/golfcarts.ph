-- The GP approval ladder (2026-12-17), also in schema.sql. Run once in the Supabase SQL Editor, after
-- add-service-and-executive.sql. Safe to run again.
--   James 10% and up, Jerus 15% and up, Edward (edwardbuenavides@) and Rey 20% and up, Kate 25% and up.
--   Under 10% a quotation can't be submitted. Someone who may approve at its GP approves their own by submitting it.
begin;

-- Edward (edwardbuenavides@) and Rey as sales managers; Kate as sales executive (her own work, and what she approves)
insert into public.staff (email, role) values
    ('edwardbuenavides@sjkguahan.com', 'sales'),
    ('reycubar@sjkguahan.com', 'sales'),
    ('katecabrera@sjkguahan.com', 'executive')
on conflict (email) do nothing;

create or replace function public.quotation_approvers(margin numeric) returns text[]
language sql immutable as $$
    -- Each approves from their GP up (2026-12-17); under 10%, nobody, so it can't be submitted
    select array(select e from (values
        (10, 'jamesugarte@sjkguahan.com'),          -- James (GM)
        (15, 'jerusvergara@sjkguahan.com'),         -- Jerus
        (20, 'edwardbuenavides@sjkguahan.com'),     -- Edward
        (20, 'reycubar@sjkguahan.com'),             -- Rey
        (25, 'katecabrera@sjkguahan.com')           -- Kate
    ) as v (min_gp, e) where round(margin, 2) >= min_gp order by min_gp, e)
$$;

create or replace function public.quotation_workflow() returns trigger
language plpgsql as $$
declare
    who text := lower(auth.jwt() ->> 'email');
    role text := public.staff_role();
    changed boolean;
begin
    if role is null or role = 'marketing' then raise exception 'Only staff who price quotations can change them'; end if;
    if tg_op = 'INSERT' then
        if role = 'pricing' then raise exception 'Sales managers prepare quotations'; end if;
        if new.status <> 'draft' then raise exception 'A new quotation starts as a draft'; end if;
        select exchange_rate, freight_pct into new.exchange_rate, new.freight_pct from public.pricing_settings where id = 1;
        new.approvers := '{}';
        new.prepared_by := who;
        new.updated_by := who; new.updated_at := now();
        new.submitted_by := null; new.submitted_at := null; new.reviewed_by := null; new.reviewed_at := null;
        new.sent_by := null; new.sent_at := null; new.review_note := '';
        return new;
    end if;
    if old.status = 'sent' then
        -- Its quote request being deleted (2026-11-18): the foreign key only unlinks it (quote_id set to null), and
        -- nothing else on it changes. Without this, a request with a sent quotation (a test one) couldn't be deleted
        if old.quote_id is not null and new.quote_id is null then
            new := old;
            new.quote_id := null;
            return new;
        end if;
        raise exception 'This quotation was sent to the customer and can no longer change';
    end if;
    -- Stamps are the trigger's to set
    new.prepared_by := old.prepared_by; new.created_at := old.created_at;
    new.submitted_by := old.submitted_by; new.submitted_at := old.submitted_at;
    new.reviewed_by := old.reviewed_by; new.reviewed_at := old.reviewed_at;
    new.sent_by := old.sent_by; new.sent_at := old.sent_at;
    new.approvers := old.approvers;
    -- Set by accounting: a quotation keeps the rate and freight it was created with
    new.exchange_rate := old.exchange_rate; new.freight_pct := old.freight_pct;
    changed := (new.customer, new.title, new.build_rows, new.build_group, new.units, new.lines, new.exchange_rate,
                new.freight_pct, new.margin_pct, new.discount_php, new.notes, new.terms, new.quote_id, new.reference)
        is distinct from (old.customer, old.title, old.build_rows, old.build_group, old.units, old.lines, old.exchange_rate,
                old.freight_pct, old.margin_pct, old.discount_php, old.notes, old.terms, old.quote_id, old.reference);
    -- The price manager (accounting) sets the rate and freight in the pricing settings, and doesn't change quotations
    if role = 'pricing' then raise exception 'Quotations are prepared by sales and approved by the sales manager or the GM'; end if;
    if new.status = old.status then
        if changed and old.status in ('submitted', 'approved') then new.status := 'draft'; end if;
        new.review_note := old.review_note;
    elsif new.status = 'submitted' then
        if old.status not in ('draft', 'returned') then raise exception 'Only a draft can be submitted'; end if;
        new.submitted_by := who; new.submitted_at := now();
        new.review_note := old.review_note;
        new.approvers := public.quotation_approvers(public.quotation_margin(new));
        if cardinality(new.approvers) = 0 then
            raise exception 'Under 10%% gross profit, a quotation can''t be submitted. Raise the price or lower the discount';
        end if;
        -- Someone who may approve it at this GP approves their own by submitting it (2026-12-17)
        if who = any(new.approvers) then
            new.status := 'approved';
            new.reviewed_by := who; new.reviewed_at := now();
            new.review_note := '';
        end if;
    elsif new.status in ('approved', 'returned') then
        if not (who = any(old.approvers)) then raise exception 'At this margin, only % can approve or return this quotation', array_to_string(old.approvers, ' or '); end if;
        if old.status <> 'submitted' then raise exception 'Only a submitted quotation can be approved or returned'; end if;
        if changed then raise exception 'Approve or return the quotation as it was submitted'; end if;
        new.reviewed_by := who; new.reviewed_at := now();
        if new.status = 'approved' then new.review_note := coalesce(new.review_note, ''); end if;
    elsif new.status = 'sent' then
        if old.status <> 'approved' then raise exception 'Only an approved quotation can be sent'; end if;
        if changed then raise exception 'Send the quotation as it was approved'; end if;
        new.sent_by := who; new.sent_at := now();
        new.review_note := old.review_note;
    elsif new.status = 'draft' then
        new.review_note := old.review_note;
    end if;
    new.updated_by := who; new.updated_at := now();
    return new;
end $$;

-- An approver sees the quotations waiting for them, whatever their role shows otherwise
drop policy if exists quotations_read on public.quotations;
create policy quotations_read on public.quotations for select to authenticated
    using (public.staff_sees_quotation(prepared_by, quote_id) or lower(auth.jwt() ->> 'email') = any(approvers));
drop policy if exists quotations_update on public.quotations;
create policy quotations_update on public.quotations for update to authenticated
    using (public.staff_sees_quotation(prepared_by, quote_id) or lower(auth.jwt() ->> 'email') = any(approvers))
    with check (public.staff_role() in ('master', 'pricing', 'sales', 'service', 'executive'));

-- Quotations already waiting for approval get the new approvers (not one under 10%: it keeps the ones it has). The
-- triggers are off for this one update: it changes nothing else
alter table public.quotations disable trigger user;
update public.quotations q set approvers = public.quotation_approvers(public.quotation_margin(q))
    where status = 'submitted' and cardinality(public.quotation_approvers(public.quotation_margin(q))) > 0;
alter table public.quotations enable trigger user;

commit;
