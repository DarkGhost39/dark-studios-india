# Dark Studios India — Website

Production-ready agency website built with Next.js 14, Tailwind CSS, Framer Motion, and Supabase.

---

## Quick Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
Copy `.env.local.example` to `.env.local` and fill in your values:
```bash
cp .env.local.example .env.local
```

### 3. Set up Supabase
Run this SQL in your Supabase SQL Editor:

```sql
-- Portfolio Reels
create table reels (
  id uuid default gen_random_uuid() primary key,
  url text not null,
  title text,
  created_at timestamp with time zone default now()
);

-- Team Members
create table team_members (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  role text not null,
  photo_url text,
  display_order integer default 0,
  created_at timestamp with time zone default now()
);

-- Site Configuration
create table site_config (
  key text primary key,
  value text not null
);

-- Default config
insert into site_config (key, value) values
  ('email', 'dgdarkghost39@gmail.com'),
  ('whatsapp', '+917742715314'),
  ('instagram', 'https://instagram.com/dg._.aryan.39'),
  ('facebook', 'https://facebook.com/darkstudiosindia');

-- Row Level Security
alter table reels enable row level security;
alter table team_members enable row level security;
alter table site_config enable row level security;

create policy "Public read reels" on reels for select using (true);
create policy "Public read team" on team_members for select using (true);
create policy "Public read config" on site_config for select using (true);
```

### 4. Add your logo
Replace `/public/logo.png` with your actual logo file:
- Format: PNG with transparent background
- Recommended size: 200x60px

### 5. Add ambient audio (optional)
Place a file named `ambient.mp3` in `/public/`. Use any royalty-free dark ambient track from Pixabay or Freesound.

### 6. Run locally
```bash
npm run dev
```

---

## Deploy to Vercel

1. Push this project to GitHub
2. Import the repo in [vercel.com](https://vercel.com)
3. Add all environment variables from `.env.local.example` in Vercel's project settings
4. Deploy

---

## Admin Panel

Visit `/admin` and enter your `ADMIN_PASSWORD`.

From the dashboard you can:
- Add/delete Instagram Reels to the Portfolio
- Add/edit/delete Team Members
- Update contact details and social links

---

## Project Structure

```
app/                    Pages
  page.tsx              Home
  services/             Services
  pricing/              Pricing
  portfolio/            Portfolio (Supabase reels)
  about/                About + Team
  contact/              Contact form
  admin/                Admin login
  admin/dashboard/      Protected dashboard
  api/                  REST API routes

components/             Shared UI components
lib/                    Supabase clients
public/                 Static assets (logo.png, ambient.mp3)
```

---

## Contact

DG Aryan — Dark Studios India  
WhatsApp: +91 77427 15314  
Instagram: @dg._.aryan.39
