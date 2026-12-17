-- The 10" 5-spoke gunmetal alloy wheel on every build (2026-12-17). The website offers it on all of them (the user's
-- choice, 2026-12-04), but the Bundles sheet has it only on Pro and Elite, so a quotation for another build had no
-- cost or price for it. This adds a "10in" option to the Wheel slot of each build without one, with the same parts and
-- quantities as the 10in option of the matching top build: Golfcarts from Pro, Lifestyle from Elite, same seats.
-- Not Included: 8" stays the standard wheel. Added as admin options (source 'admin'), so the hourly copy of the sheet
-- keeps them, and they stay editable in the admin's Builds tab.
-- Run once in the Supabase SQL Editor. Safe to run again: a build that already has a 10in wheel is left as it is.
begin;

create temporary table wheel10 on commit drop as
select b.id as build_id, src.id as source_option, w.slot,
       (select coalesce(max(o.sort), 0) + 1 from public.bundle_options o where o.build_id = b.id and lower(o.slot) = 'wheel') as sort
from public.bundle_builds b
-- the build's own Wheel slot name, as the sheet spells it
join lateral (select o.slot from public.bundle_options o where o.build_id = b.id and lower(o.slot) = 'wheel' limit 1) w on true
-- the top build with the same seats, and its 10in wheel
join public.bundle_builds top on top.product = b.product and top.config = b.config
    and top.type = case b.product when 'Golfcarts' then 'Pro' else 'Elite' end
join public.bundle_options src on src.build_id = top.id and lower(src.slot) = 'wheel' and src.option = '10in'
where not exists (select 1 from public.bundle_options o where o.build_id = b.id and lower(o.slot) = 'wheel' and o.option = '10in');

insert into public.bundle_options (build_id, slot, option, is_default, sort, source)
select build_id, slot, '10in', false, sort, 'admin' from wheel10;

insert into public.bundle_option_items (option_id, item_id, qty, sort)
select o.id, l.item_id, l.qty, l.sort
from wheel10 w
join public.bundle_options o on o.build_id = w.build_id and o.slot = w.slot and o.option = '10in'
join public.bundle_option_items l on l.option_id = w.source_option
on conflict (option_id, item_id) do nothing;

-- What was added: one row per build, with how many parts its 10in option has (no costs)
select b.product, b.config, b.type, o.option, count(l.item_id) as parts
from public.bundle_options o
join public.bundle_builds b on b.id = o.build_id
left join public.bundle_option_items l on l.option_id = o.id
where lower(o.slot) = 'wheel' and o.option = '10in'
group by b.product, b.config, b.type, b.sort, o.option
order by b.sort;

commit;
