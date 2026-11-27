-- The drawing shown for a shop and for a reward in the customer app, e.g. 'coffee' or 'croissant'.
-- The owner picks one from the set built into the app. Empty means the app shows its default drawing.
alter table public.stores add column if not exists picture text;
alter table public.rewards add column if not exists picture text;
