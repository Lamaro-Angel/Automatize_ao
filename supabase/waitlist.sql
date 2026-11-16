-- Lista de espera da Automatize. Corra este ficheiro no SQL Editor do Supabase.
-- A tabela fica fechada ao público (RLS ligada, sem políticas): só a função do servidor
-- (chave de serviço) consegue inserir e ler.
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
