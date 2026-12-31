# Suvidha Kitchen & Interiors Website

Official website and staff admin portal for **Suvidha Kitchen & Interiors** (Khopat, Thane West).

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript strict)
- **Styling:** Tailwind CSS v4 (`Marcellus` headings, `Figtree` body)
- **Backend:** Supabase (Postgres, Auth, Storage)
- **Forms & Validation:** React Hook Form + Zod

## Project Structure

- `src/app/` — Public pages (`/`, `/about`, `/services`, `/portfolio`, `/portfolio/[slug]`, `/contact`, `/privacy`), `/admin` & `/admin/login`, and API routes (`/api/enquiries`, `/api/admin/*`)
- `src/components/` — Shared layout and UI components (`Header`, `Footer`, `HeroSlideshow`, `BeforeAfterSlider`, `TestimonialCarousel`, `Reveal`, `SocialIcons`)
- `src/features/` — Domain logic for `enquiry`, `portfolio`, and `admin`
- `src/lib/supabase/` — Browser, server, and service-role Supabase clients
- `src/data/site-data.ts` — Verified studio contact info, services, and seed portfolio/reviews
- `supabase/migrations/001_initial_schema.sql` — Database tables and Row Level Security (RLS) policies

## Getting Started

1. **Install dependencies:**
   ```powershell
   npm.cmd install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your Supabase keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. **Set up Supabase:**
   - Run `supabase/migrations/001_initial_schema.sql` in your Supabase SQL Editor.
   - Disable public sign-ups under **Authentication → Sign In / Providers**.
   - Create a staff user in **Authentication → Users**, then insert their `user_id` into `public.admins`.

4. **Run locally:**
   ```powershell
   npm.cmd run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or [http://localhost:3000/admin/login](http://localhost:3000/admin/login) for staff login).

## Scripts

- `npm.cmd run dev` — Start development server
- `npm.cmd run build` — Create production build
- `npm.cmd run start` — Run production server
- `npx.cmd tsc --noEmit` — Run TypeScript typecheck
- `npm.cmd run lint` — Run ESLint
