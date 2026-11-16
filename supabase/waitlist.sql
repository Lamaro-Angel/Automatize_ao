-- Pedidos de agente de WhatsApp da Automatize (já aplicado no projeto Supabase "automatize").
-- RLS ligada: a chave publicável do site só consegue INSERIR; ler, alterar e apagar é só do dono do projeto.
create table if not exists public.waitlist (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 100),
  phone       text not null unique check (phone ~ '^[0-9]{10,15}$'),
  email       text check (email is null or char_length(email) <= 160),
  business    text not null check (business in ('saude','beleza','restauracao','ensino','oficinas','comercio','outro')),
  lang        text not null default 'pt' check (lang in ('pt','en','fr')),
  source      text not null default 'site'
);

alter table public.waitlist enable row level security;

create policy "site pode inserir pedidos" on public.waitlist
  for insert to anon
  with check (source = 'site');
