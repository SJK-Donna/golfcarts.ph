-- Two more staff roles (2026-12-17), also in schema.sql. Run once in the Supabase SQL Editor. Safe to run again.
--   service    Service sales (Albert): only the Service and support bookings, and the quotations made from them.
--              Emailed for each new service booking, not for cart requests.
--   executive  Sales executive (Edward): only his own work. He sees new cart requests nobody has taken yet, and the
--              requests and quotations he took or prepared; not the other salespeople's. Emailed for each new cart
--              request, not for service bookings.
-- Both prepare, submit and send quotations like Sales, with the same approvals by margin.
begin;

alter table public.staff drop constraint if exists staff_role_check;
alter table public.staff add constraint staff_role_check check (role in ('master', 'pricing', 'sales', 'marketing', 'service', 'executive'));
insert into public.staff (email, role) values
    ('albertipong@sjkguahan.com', 'service'),
    ('edward@golfcarts.ph', 'executive')
on conflict (email) do nothing;

-- Whether the signed-in staff member may see a quote request. security definer: it reads quotations without going
-- through their policies (which call staff_sees_quotation, below)
create or replace function public.staff_sees_quote(q_id bigint, q_source text, q_status text, q_status_by text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
    me text := lower(auth.jwt() ->> 'email');
begin
    return case public.staff_role()
        when 'master' then true when 'pricing' then true when 'sales' then true
        when 'service' then q_source = 'Service and support'
        -- a cart request nobody has taken (no quotation, still New), one he changed, or one he prepared a quotation for
        when 'executive' then q_source <> 'Service and support' and (
            (q_status = 'New' and not exists (select 1 from public.quotations t where t.quote_id = q_id))
            or q_status_by = me
            or exists (select 1 from public.quotations t where t.quote_id = q_id and t.prepared_by = me))
        else false end;
end $$;

-- The same for a quotation: service sees those it prepared or that were made from a service booking; the executive
-- only those he prepared
create or replace function public.staff_sees_quotation(t_prepared_by text, t_quote_id bigint) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
    me text := lower(auth.jwt() ->> 'email');
begin
    return case public.staff_role()
        when 'master' then true when 'pricing' then true when 'sales' then true
        when 'service' then t_prepared_by = me
            or exists (select 1 from public.quotes q where q.id = t_quote_id and q.source = 'Service and support')
        when 'executive' then t_prepared_by = me
        else false end;
end $$;

-- quote requests
drop policy if exists quotes_read on public.quotes;
create policy quotes_read on public.quotes for select to authenticated
    using (golfer_id = auth.uid() or public.staff_sees_quote(id, source, status, status_by));
drop policy if exists quotes_status on public.quotes;
create policy quotes_status on public.quotes for update to authenticated
    using (public.staff_role() in ('master', 'sales')
        or (public.staff_role() in ('service', 'executive') and public.staff_sees_quote(id, source, status, status_by)))
    with check (public.staff_role() in ('master', 'sales', 'service', 'executive'));

-- quotations
drop policy if exists quotations_read on public.quotations;
create policy quotations_read on public.quotations for select to authenticated
    using (public.staff_sees_quotation(prepared_by, quote_id) or lower(auth.jwt() ->> 'email') = any(approvers));
drop policy if exists quotations_insert on public.quotations;
create policy quotations_insert on public.quotations for insert to authenticated
    with check (public.staff_role() in ('master', 'sales', 'service', 'executive'));
drop policy if exists quotations_update on public.quotations;
create policy quotations_update on public.quotations for update to authenticated
    using (public.staff_sees_quotation(prepared_by, quote_id) or lower(auth.jwt() ->> 'email') = any(approvers))
    with check (public.staff_role() in ('master', 'pricing', 'sales', 'service', 'executive'));

-- the PSS of the quotations they may see
drop policy if exists quotation_pss_read on public.quotation_pss;
create policy quotation_pss_read on public.quotation_pss for select to authenticated
    using (exists (select 1 from public.quotations t where t.id = quotation_id));
drop policy if exists quotation_pss_insert on public.quotation_pss;
create policy quotation_pss_insert on public.quotation_pss for insert to authenticated
    with check (public.staff_role() in ('master', 'sales', 'service', 'executive') and exists (select 1 from public.quotations t where t.id = quotation_id));
drop policy if exists quotation_pss_update on public.quotation_pss;
create policy quotation_pss_update on public.quotation_pss for update to authenticated
    using (public.staff_role() in ('master', 'sales', 'service', 'executive') and exists (select 1 from public.quotations t where t.id = quotation_id))
    with check (public.staff_role() in ('master', 'sales', 'service', 'executive'));

-- the emails about the requests and quotations they may see
drop policy if exists email_log_read on public.email_log;
create policy email_log_read on public.email_log for select to authenticated
    using (public.staff_role() in ('master', 'pricing', 'sales')
        or (public.staff_role() in ('service', 'executive') and (
            (ref_table = 'quotes' and exists (select 1 from public.quotes q where q.id = ref_id))
            or (ref_table = 'quotations' and exists (select 1 from public.quotations t where t.id = ref_id)))));

-- what quotations are priced from (read only), and the page 3 picture saved with a quotation
drop policy if exists bundles_read on public.bundles;
create policy bundles_read on public.bundles for select to authenticated
    using (public.staff_role() in ('master', 'pricing', 'sales', 'service', 'executive'));
drop policy if exists sku_usd_read on public.sku_usd;
create policy sku_usd_read on public.sku_usd for select to authenticated
    using (public.staff_role() in ('master', 'pricing', 'sales', 'service', 'executive'));
do $$
declare t text;
begin
    foreach t in array array['bundle_items', 'bundle_builds', 'bundle_options', 'bundle_option_items'] loop
        execute format('drop policy if exists %1$s_read on public.%1$s', t);
        execute format('create policy %1$s_read on public.%1$s for select to authenticated using (public.staff_role() in (''master'', ''pricing'', ''sales'', ''service'', ''executive''))', t);
    end loop;
end $$;
drop policy if exists bundle_sync_read on public.bundle_sync;
create policy bundle_sync_read on public.bundle_sync for select to authenticated using (public.staff_role() in ('master', 'pricing', 'sales', 'service', 'executive'));
drop policy if exists pricing_read on public.pricing_settings;
create policy pricing_read on public.pricing_settings for select to authenticated
    using (public.staff_role() in ('master', 'pricing', 'sales', 'service', 'executive'));
drop policy if exists site_photos_quotations on storage.objects;
create policy site_photos_quotations on storage.objects for insert to authenticated
    with check (bucket_id = 'site-photos' and (storage.foldername(name))[1] = 'quotations' and public.staff_role() in ('master', 'sales', 'service', 'executive'));

-- The emails: a new service booking also goes to service, a new cart request also to the executive. The script sends
-- each new request to "sales", so they're added to that list for that request only
create or replace function public.notify_mail(event text, ref_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare
    secret text;
    script_url text;
    rec jsonb;
    extra text;
begin
    select decrypted_secret into secret from vault.decrypted_secrets where name = 'notify_secret' limit 1;
    select decrypted_secret into script_url from vault.decrypted_secrets where name = 'mail_script_url' limit 1;
    if secret is null or script_url is null then return; end if;
    if event in ('quote_created', 'quote_zoho') then
        select to_jsonb(q) into rec from public.quotes q where q.id = ref_id;
    else
        select to_jsonb(q) into rec from public.quotations q where q.id = ref_id;
    end if;
    extra := case when event <> 'quote_created' then null
        when rec ->> 'source' = 'Service and support' then 'service' else 'executive' end;
    perform net.http_post(
        url := script_url,
        headers := jsonb_build_object('Content-Type', 'application/json'),
        body := jsonb_build_object('secret', secret, 'event', event, 'id', ref_id, 'record', rec,
            'staff', jsonb_build_object(
                -- "master": who approves (super admins and the price manager), so the script asks them
                'master', coalesce((select jsonb_agg(email order by email) from public.staff where role in ('master', 'pricing')), '[]'::jsonb),
                'sales', coalesce((select jsonb_agg(email order by email) from public.staff where role = 'sales' or role = extra), '[]'::jsonb),
                -- "admins": the super admins only (2026-11-13: they also get each new quote request and service booking)
                'admins', coalesce((select jsonb_agg(email order by email) from public.staff where role = 'master'), '[]'::jsonb)))
    );
exception when others then
    raise warning 'mail script not notified: %', sqlerrm;
end $$;
revoke execute on function public.notify_mail(text, bigint) from public, anon, authenticated;

commit;
