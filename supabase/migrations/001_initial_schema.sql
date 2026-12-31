-- Suvidha Kitchen & Interiors initial database schema
-- Enforces Row Level Security (RLS) on every table per PRD.

create extension if not exists "pgcrypto";

-- Admins table (staff access only; public sign-up disabled in Supabase Auth)
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'editor' check (role in ('owner', 'editor')),
  created_at timestamptz not null default now()
);

-- Helper function to check admin membership in RLS policies
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  room_type text not null check (room_type in ('Living & Dining', 'Modular Kitchen', 'Bedroom', 'Balcony', 'Commercial', 'Full Home')),
  location_area text not null,
  scope text not null,
  materials text[] not null default '{}',
  timeline text not null,
  summary text not null default '',
  featured boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Project Images (F3: every image marked as 3d_design or completed_work)
create table if not exists public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  storage_path text not null,
  alt_text text not null,
  image_type text not null check (image_type in ('3d_design', 'completed_work')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  summary text not null,
  description text not null,
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

-- Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_display_name text not null,
  quote text not null,
  project_id uuid references public.projects(id) on delete set null,
  rating integer not null default 5 check (rating between 1 and 5),
  location_area text not null default '',
  consent boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

-- Enquiries (no public read or insert; server inserts via service role after validation & spam checks)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null default '',
  service text not null,
  message text not null default '',
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_projects_published_slug on public.projects(published, slug);
create index if not exists idx_project_images_project_order on public.project_images(project_id, sort_order);
create index if not exists idx_testimonials_published on public.testimonials(published);
create index if not exists idx_enquiries_status_created on public.enquiries(status, created_at desc);

-- Enable Row Level Security on every table
alter table public.admins enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.enquiries enable row level security;

-- Admins policies
create policy "Admins can read own record"
  on public.admins for select
  to authenticated
  using (user_id = auth.uid());

-- Projects policies
create policy "Public reads published projects"
  on public.projects for select
  to anon, authenticated
  using (published = true or public.is_admin());

create policy "Admins manage projects"
  on public.projects for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Project Images policies
create policy "Public reads images of published projects"
  on public.project_images for select
  to anon, authenticated
  using (
    public.is_admin()
    or exists (
      select 1 from public.projects p
      where p.id = project_images.project_id and p.published = true
    )
  );

create policy "Admins manage project images"
  on public.project_images for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Services policies
create policy "Public reads published services"
  on public.services for select
  to anon, authenticated
  using (published = true or public.is_admin());

create policy "Admins manage services"
  on public.services for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Testimonials policies
create policy "Public reads published consented testimonials"
  on public.testimonials for select
  to anon, authenticated
  using ((published = true and consent = true) or public.is_admin());

create policy "Admins manage testimonials"
  on public.testimonials for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Enquiries policies (no public access at all)
create policy "Admins read and update enquiries"
  on public.enquiries for select
  to authenticated
  using (public.is_admin());

create policy "Admins update enquiries"
  on public.enquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
