-- ============================================================
-- Pixela Photography Club — Crew-Only Gallery Upload Schema
-- Run this entire script once in Supabase SQL Editor.
-- ============================================================

-- 1. Allowed Crew Emails Table
create table if not exists public.allowed_crew (
  email text primary key,
  is_admin boolean not null default false,
  added_at timestamptz not null default now()
);

alter table public.allowed_crew enable row level security;

-- Signed-in users can check only their own email row
drop policy if exists "Users can check own crew status" on public.allowed_crew;
create policy "Users can check own crew status"
  on public.allowed_crew
  for select
  to authenticated
  using (lower(email) = lower(auth.jwt() ->> 'email'));

-- Helper function: is the current user an authorized crew member?
create or replace function public.is_pixela_crew()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.allowed_crew
    where lower(email) = lower(auth.jwt() ->> 'email')
  );
$$;

-- Helper function: is the current user a Pixela admin?
create or replace function public.is_pixela_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.allowed_crew
    where lower(email) = lower(auth.jwt() ->> 'email')
      and is_admin = true
  );
$$;

-- Seed verified crew emails from src/data/clubData.ts
insert into public.allowed_crew (email, is_admin)
values
  ('abhayraj0014@gmail.com', false),
  ('abhishekmourya2103@gmail.com', false),
  ('ambasthatushar@gmail.com', false),
  ('anshikasinghbaghel41@gmail.com', false),
  ('anshitaanshi11@gmail.com', false),
  ('anujchoudharyac007@gmail.com', false),
  ('anveshakhushi1455@gmail.com', false),
  ('anyajain1812@gmail.com', false),
  ('arunrajput9165@gmail.com', false),
  ('ay6674144@gmail.com', false),
  ('ayushgupta10205@gmail.com', false),
  ('bhoomirathoresjc@gmail.com', false),
  ('bshantanu48@gmail.com', false),
  ('chaitanya98266@gmail.com', false),
  ('dangiwal7@gmail.com', false),
  ('ghratikabopche198@gmail.com', false),
  ('gourirai11052007@gmail.com', false),
  ('hasanimam03565@gmail.com', false),
  ('himanshsrma1313@gmail.com', false),
  ('khiljanhavi@gmail.com', false),
  ('khushichauhan083@gmail.com', false),
  ('lakshyakalbhor7@gmail.com', false),
  ('lukeshdocm2026@gmail.com', false),
  ('meetutripathi670@gmail.com', false),
  ('mr.deepakjoshi0990@gmail.com', false),
  ('mynameisnazim9977@gmail.com', false),
  ('naman.1812006@gmail.com', false),
  ('namansable140@gmail.com', false),
  ('nemaa593@gmail.com', false),
  ('nikhilgawande051@gmail.com', false),
  ('nyalikachhabda04@gmail.com', false),
  ('ojashva.bhikonde@gmail.com', false),
  ('oshinenoriya@gmail.com', false),
  ('paliharshita04@gmail.com', false),
  ('parihar.chandramohan14906@gmail.com', false),
  ('pixela@oriental.ac.in', true),
  ('poorvavyas22@gmail.com', false),
  ('prishapandey1601@gmail.com', false),
  ('rahul47.in@gmail.com', false),
  ('richaldongre12@gmail.com', false),
  ('sanidhyagupta1500@gmail.com', false),
  ('sarthaksatpute2007@gmail.com', false),
  ('sharmapankaj9575@gmail.com', false),
  ('shivamofficial8001@gmail.com', false),
  ('shivangahirwar1@gmail.com', false),
  ('shivg1208@gmail.com', false),
  ('shreyansh440@gmail.com', false),
  ('shubh.vishwakarma789@gmail.com', false),
  ('sumitvashishtha@oriental.ac.in', true),
  ('sushilanand411@gmail.com', false),
  ('thakurjaywardhansingh@gmail.com', false),
  ('vermaaryan4803@gmail.co', false),
  ('vishalgurjar11111111@gmail.com', false),
  ('visheshsahu123s@gmail.com', false)
on conflict (email) do nothing;

-- 2. Gallery Uploads Table
create table if not exists public.gallery_uploads (
  id uuid primary key default gen_random_uuid(),
  frame_number text not null default 'PX_LIVE',
  title text not null,
  category text not null default 'Crew Clicks'
    check (category in ('Shutter Stories Winners', 'Crew Clicks', 'Event Coverage', 'Cinematography')),
  photographer text not null default 'Pixela Crew',
  unit text not null default 'Pixela Collective',
  event_or_place text not null default 'OGI Bhopal',
  date text not null default '2026',
  camera text not null default 'Digital Camera',
  lens text not null default 'Prime Lens',
  aperture text not null default 'f/2.0',
  shutter text not null default '1/250s',
  iso text not null default 'ISO 100',
  image_url text not null,
  storage_path text not null,
  uploaded_by_email text not null,
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.gallery_uploads enable row level security;

-- Public can view approved photos
drop policy if exists "Public can view approved gallery uploads" on public.gallery_uploads;
create policy "Public can view approved gallery uploads"
  on public.gallery_uploads
  for select
  using (
    approved = true
    or lower(uploaded_by_email) = lower(auth.jwt() ->> 'email')
    or public.is_pixela_admin()
  );

-- ONLY verified crew members can insert new photos
drop policy if exists "Only crew can upload gallery rows" on public.gallery_uploads;
create policy "Only crew can upload gallery rows"
  on public.gallery_uploads
  for insert
  to authenticated
  with check (
    public.is_pixela_crew()
    and lower(uploaded_by_email) = lower(auth.jwt() ->> 'email')
  );

-- Uploader or admin can delete a photo
drop policy if exists "Uploader or admin can delete gallery rows" on public.gallery_uploads;
create policy "Uploader or admin can delete gallery rows"
  on public.gallery_uploads
  for delete
  to authenticated
  using (
    lower(uploaded_by_email) = lower(auth.jwt() ->> 'email')
    or public.is_pixela_admin()
  );

-- 3. Public Storage Bucket for Gallery Images
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

-- Public read access to gallery images
drop policy if exists "Public can read gallery images" on storage.objects;
create policy "Public can read gallery images"
  on storage.objects
  for select
  using (bucket_id = 'gallery');

-- ONLY verified crew can upload image files into 'gallery' bucket
drop policy if exists "Only crew can upload gallery images" on storage.objects;
create policy "Only crew can upload gallery images"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'gallery'
    and public.is_pixela_crew()
  );

-- Uploader or admin can delete files
drop policy if exists "Crew owner or admin can delete gallery images" on storage.objects;
create policy "Crew owner or admin can delete gallery images"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'gallery'
    and (owner = auth.uid() or public.is_pixela_admin())
  );
