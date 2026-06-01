# Next-Gen Learning Dashboard

A futuristic student learning dashboard built for the Frontend Intern Challenge.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase
- Framer Motion
- Lucide React

## Features

- Dark mode Bento Grid layout
- Server Component data fetching from Supabase
- Dynamic course cards
- Animated progress bars
- Staggered page load animation
- Spring-based card hover effects
- Responsive sidebar and mobile bottom navigation
- Loading skeletons
- Graceful error handling

## Supabase Table

Table name: `courses`

Fields:

- `id` uuid primary key
- `title` text
- `progress` integer
- `icon_name` text
- `created_at` timestamp

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=