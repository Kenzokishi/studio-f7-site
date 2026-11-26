
-- Tables
create table public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  description text not null default '',
  media_url text not null,
  media_type text not null check (media_type in ('image','video')),
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.brands (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.site_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

-- Enable RLS
alter table public.portfolio_items enable row level security;
alter table public.brands enable row level security;
alter table public.site_settings enable row level security;

-- Public read
create policy "Public read portfolio" on public.portfolio_items for select using (true);
create policy "Public read brands" on public.brands for select using (true);
create policy "Public read settings" on public.site_settings for select using (true);

-- Authenticated full write (single-admin app)
create policy "Auth insert portfolio" on public.portfolio_items for insert to authenticated with check (true);
create policy "Auth update portfolio" on public.portfolio_items for update to authenticated using (true);
create policy "Auth delete portfolio" on public.portfolio_items for delete to authenticated using (true);

create policy "Auth insert brands" on public.brands for insert to authenticated with check (true);
create policy "Auth update brands" on public.brands for update to authenticated using (true);
create policy "Auth delete brands" on public.brands for delete to authenticated using (true);

create policy "Auth upsert settings" on public.site_settings for insert to authenticated with check (true);
create policy "Auth update settings" on public.site_settings for update to authenticated using (true);

-- Storage bucket (public read)
insert into storage.buckets (id, name, public) values ('site-media','site-media', true)
on conflict (id) do nothing;

-- Storage policies
create policy "Public read site-media" on storage.objects for select using (bucket_id = 'site-media');
create policy "Auth upload site-media" on storage.objects for insert to authenticated with check (bucket_id = 'site-media');
create policy "Auth update site-media" on storage.objects for update to authenticated using (bucket_id = 'site-media');
create policy "Auth delete site-media" on storage.objects for delete to authenticated using (bucket_id = 'site-media');
