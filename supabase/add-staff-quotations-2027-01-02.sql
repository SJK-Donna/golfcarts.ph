-- New quotation from the admin (2027-01-02): sales, service sales, sales executives and super admins start a quotation
-- for a customer who called, walked in or messaged, without a website request. The admin saves it as a request
-- (entered_by = who typed it) and opens its quotation. Such a request:
--   - sends no "we received your request" email and no new-request email to the team (they typed it themselves);
--   - still becomes a Zoho CRM lead (sent the way Marketing's "Send again" sends one);
--   - belongs to whoever entered it, so service sales and sales executives see it (status_by = them).
-- Run once in the Supabase SQL editor.
begin;

alter table public.quotes add column if not exists entered_by text;

-- Who entered it comes from the sign-in, never from the page: staff get their email, everyone else none
create or replace function public.stamp_quote_entered_by() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if public.staff_role() in ('master', 'sales', 'service', 'executive') then
        new.entered_by := lower(auth.jwt() ->> 'email');
        new.status_by := new.entered_by;
        new.status_at := now();
    else
        new.entered_by := null;
        new.status_by := null;
    end if;
    return new;
end $$;

drop trigger if exists quotes_entered_by on public.quotes;
create trigger quotes_entered_by before insert on public.quotes
    for each row execute function public.stamp_quote_entered_by();

drop policy if exists quotes_insert on public.quotes;
create policy quotes_insert on public.quotes for insert to anon, authenticated
    with check ((golfer_id is null or golfer_id = auth.uid()) and status = 'New'
        and (status_by is null or (entered_by is not null and status_by = entered_by)));

create or replace function public.quote_created_mail() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    -- Waits for the script to send it to Zoho CRM (zoho_leads); never stops the request itself
    begin
        insert into public.zoho_leads (quote_id, reference, name, model) values (new.id, new.reference, new.name, new.model)
        on conflict (quote_id) do nothing;
    exception when others then
        raise warning 'zoho lead not queued: %', sqlerrm;
    end;
    -- Entered by staff: only the Zoho lead, no emails
    if new.entered_by is not null then
        perform public.notify_mail('quote_zoho', new.id);
    else
        perform public.notify_mail('quote_created', new.id);
    end if;
    return new;
end $$;

-- Service sales also see the requests they entered; a sales executive's "nobody has taken it" leaves out one
-- another person entered
create or replace function public.staff_sees_quote(q_id bigint, q_source text, q_status text, q_status_by text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
    me text := lower(auth.jwt() ->> 'email');
begin
    return case public.staff_role()
        when 'master' then true when 'pricing' then true when 'sales' then true
        when 'service' then q_source = 'Service and support' or q_status_by = me
        when 'executive' then q_source <> 'Service and support' and (
            (q_status = 'New' and q_status_by is null and not exists (select 1 from public.quotations t where t.quote_id = q_id))
            or q_status_by = me
            or exists (select 1 from public.quotations t where t.quote_id = q_id and t.prepared_by = me))
        else false end;
end $$;

commit;
