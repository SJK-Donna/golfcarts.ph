-- Homepage carousel (2026-12-09): the "Shop now" buttons on banners 1 and 2 open the new Shop all carts page (shop/).
-- Run once in the Supabase SQL Editor, AFTER the site code with the Shop page is live on GitHub Pages.
-- Changes only those two buttons' destination; it changes nothing if either banner no longer has a "Shop now" button.
update public.site_edits
set value = jsonb_set(jsonb_set(jsonb_set(value,
        '{slides,0,route2}', '"shop"'),
        '{slides,0,slug2}', 'null'),
        '{slides,1,route2}', '"shop"')
where key = 'banners'
  and value->'slides'->0->>'cta2' = 'Shop now'
  and value->'slides'->1->>'cta2' = 'Shop now';
