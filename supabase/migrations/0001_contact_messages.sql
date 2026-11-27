-- Messages sent through the portfolio contact form.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 200),
  message text not null check (char_length(message) between 10 and 4000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Visitors (anon key) may insert a message but can never read, change or delete any.
drop policy if exists "anon can insert messages" on public.contact_messages;
create policy "anon can insert messages"
  on public.contact_messages
  for insert
  to anon
  with check (true);

revoke all on public.contact_messages from anon, authenticated;
grant insert on public.contact_messages to anon;
