# Aven Global

Leadership, Personal Development & Digital Skills Platform built with Next.js 14, Supabase, and deployed on Vercel.

## Tech Stack
- **Framework**: Next.js 14 (App Router, TypeScript)
- **Database & Auth**: Supabase
- **Styling**: Tailwind CSS + CSS variables
- **Deployment**: Vercel

## Pages
| Route | Description |
|---|---|
| `/` | Homepage |
| `/courses` | Course listing |
| `/courses/[slug]` | Course detail |
| `/personal-development` | Personal dev pillars |
| `/pricing` | Aven Pro plans |
| `/blog` | Blog listing |
| `/blog/[slug]` | Blog post |
| `/contact` | Contact form |
| `/faqs` | FAQ accordion |
| `/auth/login` | Sign in |
| `/auth/register` | Register |
| `/dashboard` | Student dashboard |

## Supabase Setup
Run `supabase/schema.sql` in Supabase SQL Editor.

## Make yourself admin
```sql
update public.profiles set role = 'admin' where email = 'your@email.com';
```
