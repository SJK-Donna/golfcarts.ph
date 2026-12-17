-- Who gets the new-request emails (2026-12-17), also in schema.sql. Run once in the Supabase SQL Editor, after
-- add-service-and-executive.sql. Safe to run again.
--   Each person's request_emails says which new requests they're emailed: 'all' (cart quote requests and service
--   bookings), 'cart', 'service' or 'none'. Empty means by their role: sales managers all, service sales service
--   bookings, sales executives cart requests, the rest none. Super admins get every request anyway.
--   Approval emails don't change: they go to whoever may approve the quotation at its GP.
begin;

alter table public.staff add column if not exists request_emails text;
alter table public.staff drop constraint if exists staff_request_emails_check;
alter table public.staff add constraint staff_request_emails_check check (request_emails in ('all', 'cart', 'service', 'none'));

-- Joel (Head of Growth) as marketing, like Michael and Carlo
insert into public.staff (email, role) values ('joelpalapal@sjkguahan.com', 'marketing') on conflict (email) do nothing;
-- Michael, Carlo and Joel get every new request; Kate none (she still gets the approvals at 25% and up)
update public.staff set request_emails = 'all' where email in ('michael.serna@sjkguahan.com', 'carlovaldez@sjkguahan.com', 'joelpalapal@sjkguahan.com');
update public.staff set request_emails = 'none' where email = 'katecabrera@sjkguahan.com';
-- Jasper: service only (the service bookings in the admin, and their emails)
update public.staff set role = 'service' where email = 'jasperbuiza@sjkguahan.com';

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
                    where coalesce(s.request_emails, case s.role when 'sales' then 'all' when 'service' then 'service' when 'executive' then 'cart' else 'none' end)
                        in ('all', kind)), '[]'::jsonb),
                -- "admins": the super admins only (2026-11-13: they also get each new quote request and service booking)
                'admins', coalesce((select jsonb_agg(email order by email) from public.staff where role = 'master'), '[]'::jsonb)))
    );
exception when others then
    raise warning 'mail script not notified: %', sqlerrm;
end $$;
revoke execute on function public.notify_mail(text, bigint) from public, anon, authenticated;

-- Who gets which new requests now
select email, role, coalesce(request_emails, case role when 'sales' then 'all' when 'service' then 'service' when 'executive' then 'cart' when 'master' then 'all' else 'none' end) as new_request_emails
from public.staff order by role, email;

commit;
