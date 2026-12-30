create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  requirement text not null,
  message text
);

alter table public.enquiries enable row level security;

-- Public website visitors may submit enquiries. No public read/update/delete access is granted.
create policy "Allow public enquiry submissions"
on public.enquiries
for insert
to anon
with check (
  length(trim(name)) > 0
  and length(trim(phone)) > 0
  and length(trim(requirement)) > 0
);

-- Read enquiries only from the Supabase dashboard or a future authenticated admin interface.
