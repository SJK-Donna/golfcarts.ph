-- Zoho Inventory's rates (2026-12-17): a quotation line the bundles don't have (the Premium Caddie Cooler, SJK-1363)
-- takes its cost from Zoho's purchase rate. Kept apart from zoho_items, which every staff role reads: only those who
-- see bundle costs read these. Run once in the Supabase SQL editor; the email script's next Zoho run fills them in
begin;

create table if not exists public.zoho_item_rates (
    sku text primary key,
    purchase_rate numeric,  -- Zoho's purchase rate, pesos
    rate numeric,           -- Zoho's selling rate, pesos
    updated_at timestamptz not null default now()
);
alter table public.zoho_item_rates enable row level security;
drop policy if exists zoho_item_rates_read on public.zoho_item_rates;
create policy zoho_item_rates_read on public.zoho_item_rates for select to authenticated
    using (public.staff_role() in ('master', 'pricing', 'sales', 'service', 'executive'));

create or replace function public.save_zoho_items(secret text, items jsonb, complete boolean default false)
returns void language plpgsql security definer set search_path = public as $$
begin
    if secret is null or secret is distinct from (select decrypted_secret from vault.decrypted_secrets where name = 'notify_secret' limit 1) then
        raise exception 'Not allowed';
    end if;
    insert into public.zoho_items (sku, item_id, name, category, unit, has_photo, available_stock, stock_on_hand, reorder_level)
    select distinct on (i->>'sku') i->>'sku', coalesce(i->>'item_id', ''), coalesce(i->>'name', ''), coalesce(i->>'category', ''),
        coalesce(i->>'unit', ''), coalesce((i->>'has_photo')::boolean, false),
        nullif(i->>'available_stock', '')::numeric, nullif(i->>'stock_on_hand', '')::numeric, nullif(i->>'reorder_level', '')::numeric
    from jsonb_array_elements(coalesce(items, '[]'::jsonb)) i
    where coalesce(i->>'sku', '') <> ''
    on conflict (sku) do update set item_id = excluded.item_id, name = excluded.name, category = excluded.category,
        unit = excluded.unit, has_photo = excluded.has_photo, available_stock = excluded.available_stock,
        stock_on_hand = excluded.stock_on_hand, reorder_level = excluded.reorder_level, updated_at = now();
    -- The rates, when the script sends them
    insert into public.zoho_item_rates (sku, purchase_rate, rate)
    select distinct on (i->>'sku') i->>'sku', nullif(i->>'purchase_rate', '')::numeric, nullif(i->>'rate', '')::numeric
    from jsonb_array_elements(coalesce(items, '[]'::jsonb)) i
    where coalesce(i->>'sku', '') <> '' and (i ? 'purchase_rate' or i ? 'rate')
    on conflict (sku) do update set purchase_rate = excluded.purchase_rate, rate = excluded.rate, updated_at = now();
    if complete then
        delete from public.zoho_items where sku not in (select i->>'sku' from jsonb_array_elements(coalesce(items, '[]'::jsonb)) i);
        delete from public.zoho_item_rates where sku not in (select sku from public.zoho_items);
    end if;
    update public.sku_photo_sync set items = (select count(*) from public.zoho_items) where id = 1;
end $$;
revoke execute on function public.save_zoho_items(text, jsonb, boolean) from public;
grant execute on function public.save_zoho_items(text, jsonb, boolean) to anon, authenticated;

commit;
