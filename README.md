# Laksmiram Traders website

A responsive Next.js website for Laksmiram Traders, Tiruvannamalai.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Supabase (enquiry storage)
- Vercel deployment

## Local setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add the Supabase project URL and anon/publishable key.
5. Run `npm run dev` and open http://localhost:3000.

The enquiry form falls back to WhatsApp if Supabase environment variables are not configured.

## Supabase setup
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`.
4. Add the same environment variables in Vercel Project Settings.

The SQL enables public insert only. Do not expose a service-role key in the browser.

## Deploy to Vercel
Import the project repository into Vercel, set the two public Supabase environment variables, and deploy. Vercel auto-detects Next.js.

## Before launch
- Replace the temporary solar stock photos with approved Laksmiram Traders project photos.
- Add verified product brands, warranties, certifications and installation credentials only after confirmation.
- Test enquiry submission and WhatsApp links on mobile.
- Add favicon and the original high-resolution company logo.
- Add privacy policy and consent wording if required.
