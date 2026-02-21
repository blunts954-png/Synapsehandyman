# Blue Army Handyman Service - Homepage

This project is built using:
- **Next.js** (App Router)
- **Tailwind CSS**
- **Lucide Icons**
- **Supabase** (Mocked integration for lead storage)

## 1. Local Development

Run the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 2. Environment Variables

Create a \`.env.local\` file in the root with the following variables before deploying to production:

```env
# Supabase
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Twilio (SMS Automation)
TWILIO_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_purchased_number

# Email Notification (e.g. Resend)
RESEND_API_KEY=your_resend_api_key
OWNER_EMAIL=leads@bluearmyhandyman.com
```

## 3. Database Schema (Supabase / Postgres)

Set up a \`leads\` table and a \`mission_photos\` storage bucket.

**SQL Schema:**
```sql
create table public.leads (
    id uuid default gen_random_uuid() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    name text not null,
    mobile text not null,
    zip text not null,
    mission_type text not null, -- 'Half-Day Mission', 'Full-Day Mission', 'Not Sure Yet'
    description text not null,  -- Min 15 chars
    source text default 'Homepage',
    utms text,
    photo_urls text[]           -- Array of public URLs from the storage bucket
);

-- Row Level Security (Secure the table)
alter table public.leads enable row level security;
-- Policy to allow the server (Service Role) to insert and read.
```

**Storage Bucket:**
Create a public storage bucket in Supabase called \`mission_photos\`.

## 4. SEO & Performance
- **LocalBusiness Schema** matches the geo service area and limits the prices to $500–$1,000 correctly.
- **Image Strategy**: Future images must follow the pattern \`bakersfield-service-type-blue-army.jpg\` (e.g., \`bakersfield-fence-repair-blue-army.jpg\`) with strong descriptive \`alt\` attributes to ensure peak local-SEO impact.
- **Web Vitals**: CSS optimizations and Next.js structure guarantee minimal render-blocking. Heavy load elements defer nicely.

## 5. Deployment
We recommend **Vercel** for hosting Next.js projects seamlessly.
1. Push to GitHub.
2. Link repo to Vercel.
3. Paste the \`.env.local\` variables into the Vercel Settings panel.
4. Deploy!
