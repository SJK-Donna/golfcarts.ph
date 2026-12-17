-- Edward's second account approves from 20% too (2026-12-17): edward@golfcarts.ph and edwardbuenavides@sjkguahan.com
-- are one person. He stays 'sales'. Run once in the Supabase SQL editor (after update-gp-approvers-2026-12-17.sql).
begin;

update public.staff set role = 'sales' where email = 'edward@golfcarts.ph';

create or replace function public.quotation_approvers(margin numeric) returns text[]
language sql immutable as $$
    -- Each approves from their GP up (2026-12-17); under 10%, nobody, so it can't be submitted
    select array(select e from (values
        (10, 'jamesugarte@sjkguahan.com'),          -- James (GM)
        (15, 'jerusvergara@sjkguahan.com'),         -- Jerus
        (20, 'edwardbuenavides@sjkguahan.com'),     -- Edward
        (20, 'edward@golfcarts.ph'),                -- Edward (his golfcarts.ph account)
        (20, 'reycubar@sjkguahan.com'),             -- Rey
        (25, 'katecabrera@sjkguahan.com')           -- Kate
    ) as v (min_gp, e) where round(margin, 2) >= min_gp order by min_gp, e)
$$;

-- Quotations already waiting for approval get the new approvers. The triggers are off for this one update: it changes
-- nothing else
alter table public.quotations disable trigger user;
update public.quotations q set approvers = public.quotation_approvers(public.quotation_margin(q))
    where status = 'submitted' and cardinality(public.quotation_approvers(public.quotation_margin(q))) > 0;
alter table public.quotations enable trigger user;

commit;

select m, public.quotation_approvers(m) from (values (19.99), (20), (25)) as t (m);
