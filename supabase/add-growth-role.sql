-- Head of Growth (2026-12-17), also in schema.sql. Run once in the Supabase SQL Editor, after add-service-and-executive.sql
-- and update-request-emails-2026-12-17.sql. Safe to run again.
--   Everything Marketing has (site content, products, photos, page builder, Zoho leads, chat), plus read-only access to
--   every quote request, quotation and golfer, and every new-request email. Doesn't prepare, approve or send quotations.
begin;

alter table public.staff drop constraint if exists staff_role_check;
alter table public.staff add constraint staff_role_check check (role in ('master', 'pricing', 'sales', 'marketing', 'service', 'executive', 'growth'));
insert into public.staff (email, role) values ('joelpalapal@sjkguahan.com', 'growth') on conflict (email) do update set role = 'growth';


create or replace function public.page_builder() returns boolean
language sql stable security definer set search_path = public as $$
    select coalesce((select page_builder or role in ('marketing', 'growth') from public.staff where email = lower(auth.jwt() ->> 'email')), false)
$$;

create or replace function public.quotation_workflow() returns trigger
language plpgsql as $$
declare
    who text := lower(auth.jwt() ->> 'email');
    role text := public.staff_role();
    changed boolean;
begin
    if role is null or role in ('marketing', 'growth') then raise exception 'Only staff who price quotations can change them'; end if;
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

create or replace function public.staff_sees_quote(q_id bigint, q_source text, q_status text, q_status_by text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
    me text := lower(auth.jwt() ->> 'email');
begin
    return case public.staff_role()
        when 'master' then true when 'pricing' then true when 'sales' then true when 'growth' then true
        when 'service' then q_source = 'Service and support'
        -- a cart request nobody has taken (no quotation, still New), one he changed, or one he prepared a quotation for
        when 'executive' then q_source <> 'Service and support' and (
            (q_status = 'New' and not exists (select 1 from public.quotations t where t.quote_id = q_id))
            or q_status_by = me
            or exists (select 1 from public.quotations t where t.quote_id = q_id and t.prepared_by = me))
        else false end;
end $$;

create or replace function public.staff_sees_quotation(t_prepared_by text, t_quote_id bigint) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
    me text := lower(auth.jwt() ->> 'email');
begin
    return case public.staff_role()
        when 'master' then true when 'pricing' then true when 'sales' then true when 'growth' then true
        when 'service' then t_prepared_by = me
            or exists (select 1 from public.quotes q where q.id = t_quote_id and q.source = 'Service and support')
        when 'executive' then t_prepared_by = me
        else false end;
end $$;

create or replace function public.retry_zoho_lead(ref_id bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
    if coalesce(public.staff_role(), '') not in ('master', 'marketing', 'growth') then raise exception 'Not allowed'; end if;
    update public.zoho_leads set status = 'pending', error = '', updated_at = now()
    where quote_id = ref_id and (status = 'failed' or (status = 'pending' and updated_at < now() - interval '10 minutes'));
    if not found then raise exception 'Only a lead that failed can be sent again'; end if;
    perform public.notify_mail('quote_zoho', ref_id);
end $$;

create or replace function public.chat_reply(p_thread bigint, p_body text)
returns void language plpgsql security definer set search_path = public as $$
begin
    if coalesce(public.staff_role(), '') not in ('master', 'marketing', 'growth') then raise exception 'Not allowed'; end if;
    p_body := btrim(coalesce(p_body, ''));
    if p_body = '' or char_length(p_body) > 2000 then raise exception 'Enter a reply of up to 2,000 characters'; end if;
    insert into public.chat_messages (thread_id, sender, staff_email, body) values (p_thread, 'staff', lower(auth.jwt() ->> 'email'), p_body);
    update public.chat_threads set last_message_at = now(), last_sender = 'staff', last_body = left(p_body, 200), staff_read_at = now() where chat_threads.id = p_thread;
end $$;

create or replace function public.chat_mark_read(p_thread bigint)
returns void language plpgsql security definer set search_path = public as $$
begin
    if coalesce(public.staff_role(), '') not in ('master', 'marketing', 'growth') then raise exception 'Not allowed'; end if;
    update public.chat_threads set staff_read_at = now() where chat_threads.id = p_thread;
end $$;

create or replace function public.chat_set_status(p_thread bigint, p_status text)
returns void language plpgsql security definer set search_path = public as $$
begin
    if coalesce(public.staff_role(), '') not in ('master', 'marketing', 'growth') then raise exception 'Not allowed'; end if;
    if p_status not in ('open', 'closed') then raise exception 'Status must be open or closed'; end if;
    update public.chat_threads set status = p_status, staff_read_at = now() where chat_threads.id = p_thread;
end $$;

create or replace function public.notify_mail(event text, ref_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare
    secret text;
    script_url text;
    rec jsonb;
    kind text;
begin
    select decrypted_secret into secret from vault.decrypted_secrets where name = 'notify_secret' limit 1;
    select decrypted_secret into script_url from vault.decrypted_secrets where name = 'mail_script_url' limit 1;
    if secret is null or script_url is null then return; end if;
    if event in ('quote_created', 'quote_zoho') then
        select to_jsonb(q) into rec from public.quotes q where q.id = ref_id;
    else
        select to_jsonb(q) into rec from public.quotations q where q.id = ref_id;
    end if;
    -- A new request is a service booking or a cart request; each goes to the people whose request_emails (or role) take it
    kind := case when rec ->> 'source' = 'Service and support' then 'service' else 'cart' end;
    perform net.http_post(
        url := script_url,
        headers := jsonb_build_object('Content-Type', 'application/json'),
        body := jsonb_build_object('secret', secret, 'event', event, 'id', ref_id, 'record', rec,
            'staff', jsonb_build_object(
                -- "master": who approves (super admins and the price manager), so the script asks them
                'master', coalesce((select jsonb_agg(email order by email) from public.staff where role in ('master', 'pricing')), '[]'::jsonb),
                -- "sales": who gets the new request (the script sends each one to them and to the super admins)
                'sales', coalesce((select jsonb_agg(email order by email) from public.staff s
                    where coalesce(s.request_emails, case s.role when 'sales' then 'all' when 'growth' then 'all' when 'service' then 'service' when 'executive' then 'cart' else 'none' end)
                        in ('all', kind)), '[]'::jsonb),
                -- "admins": the super admins only (2026-11-13: they also get each new quote request and service booking)
                'admins', coalesce((select jsonb_agg(email order by email) from public.staff where role = 'master'), '[]'::jsonb)))
    );
exception when others then
    raise warning 'mail script not notified: %', sqlerrm;
end $$;

drop policy if exists golfers_read on public.golfers;
create policy golfers_read on public.golfers for select to authenticated
    using (id = auth.uid() or public.staff_role() in ('master', 'sales', 'growth'));

drop policy if exists builds_read on public.saved_builds;
create policy builds_read on public.saved_builds for select to authenticated
    using (golfer_id = auth.uid() or public.staff_role() in ('master', 'sales', 'growth'));

drop policy if exists email_log_read on public.email_log;
create policy email_log_read on public.email_log for select to authenticated
    using (public.staff_role() in ('master', 'pricing', 'sales', 'growth')
        or (public.staff_role() in ('service', 'executive') and (
            (ref_table = 'quotes' and exists (select 1 from public.quotes q where q.id = ref_id))
            or (ref_table = 'quotations' and exists (select 1 from public.quotations t where t.id = ref_id)))));

drop policy if exists zoho_leads_read on public.zoho_leads;
create policy zoho_leads_read on public.zoho_leads for select to authenticated
    using (public.staff_role() in ('master', 'marketing', 'growth'));

drop policy if exists sku_site_photos_change on public.sku_site_photos;
create policy sku_site_photos_change on public.sku_site_photos for all to authenticated
    using (public.staff_role() in ('master', 'marketing', 'growth', 'pricing'))
    with check (public.staff_role() in ('master', 'marketing', 'growth', 'pricing'));

drop policy if exists edits_write on public.site_edits;
create policy edits_write on public.site_edits for all to authenticated
    using (public.staff_role() in ('master', 'marketing', 'growth') and key not like 'page-sections:%' and key not like 'custom-page:%')
    with check (public.staff_role() in ('master', 'marketing', 'growth') and key not like 'page-sections:%' and key not like 'custom-page:%');

drop policy if exists site_photos_read on storage.objects;
create policy site_photos_read on storage.objects for select to authenticated
    using (bucket_id = 'site-photos' and public.staff_role() in ('master', 'marketing', 'growth'));

drop policy if exists site_photos_upload on storage.objects;
create policy site_photos_upload on storage.objects for insert to authenticated
    with check (bucket_id = 'site-photos' and public.staff_role() in ('master', 'marketing', 'growth', 'pricing'));

drop policy if exists site_photos_change on storage.objects;
create policy site_photos_change on storage.objects for update to authenticated
    using (bucket_id = 'site-photos' and public.staff_role() in ('master', 'marketing', 'growth'))
    with check (bucket_id = 'site-photos' and public.staff_role() in ('master', 'marketing', 'growth'));

drop policy if exists site_photos_delete on storage.objects;
create policy site_photos_delete on storage.objects for delete to authenticated
    using (bucket_id = 'site-photos' and public.staff_role() in ('master', 'marketing', 'growth'));

drop policy if exists chat_threads_read on public.chat_threads;
create policy chat_threads_read on public.chat_threads for select to authenticated
    using (public.staff_role() in ('master', 'marketing', 'growth'));

drop policy if exists chat_messages_read on public.chat_messages;
create policy chat_messages_read on public.chat_messages for select to authenticated
    using (public.staff_role() in ('master', 'marketing', 'growth'));

drop policy if exists chat_settings_read on public.chat_settings;
create policy chat_settings_read on public.chat_settings for select to authenticated
    using (public.staff_role() in ('master', 'marketing', 'growth'));

drop policy if exists chat_settings_write on public.chat_settings;
create policy chat_settings_write on public.chat_settings for update to authenticated
    using (public.staff_role() in ('master', 'marketing', 'growth')) with check (public.staff_role() in ('master', 'marketing', 'growth'));


commit;
