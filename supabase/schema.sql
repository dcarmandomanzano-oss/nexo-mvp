-- ============================================================================
-- NEXO — Esquema PostgreSQL para Supabase (Auth + RLS + Realtime)
-- «Las conexiones correctas pueden cambiarlo todo»
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Perfiles de usuarios (vinculados a auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  avatar_url text,
  city text not null,
  country text not null default 'Chile',
  profession text not null,
  category text not null,
  skills text[] not null default '{}',
  experience text not null default '',
  interests text[] not null default '{}',
  offers text not null default '',
  seeks text not null default '',
  goals text[] not null default '{}',
  bio text not null default '',
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Oportunidades
create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  type text not null check (type in (
    'Busco socio',
    'Ofrezco servicio',
    'Busco colaborador',
    'Tengo una idea de negocio',
    'Necesito ayuda',
    'Busco inversión'
  )),
  title text not null,
  description text not null,
  category text not null,
  location text not null,
  budget text,
  required_skills text[] not null default '{}',
  collaboration_type text not null,
  created_at timestamptz not null default now()
);

-- 3. Proyectos colaborativos
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  founder_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  tagline text not null default '',
  description text not null,
  needed_skills text[] not null default '{}',
  status text not null check (status in ('Buscando equipo', 'En construcción', 'En validación', 'Lanzado')),
  category text not null,
  city text not null,
  created_at timestamptz not null default now()
);

-- 4. Postulaciones a proyectos
create table if not exists public.project_applications (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  applicant_id uuid not null references public.profiles(id) on delete cascade,
  role text not null,
  message text not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now(),
  unique(project_id, applicant_id)
);

-- 5. Conexiones
create table if not exists public.connections (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  addressee_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  note text,
  created_at timestamptz not null default now(),
  unique(requester_id, addressee_id)
);

-- 6. Mensajes directos
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

-- Índices recomendados
create index if not exists idx_opportunities_category on public.opportunities(category);
create index if not exists idx_opportunities_type on public.opportunities(type);
create index if not exists idx_connections_requester on public.connections(requester_id);
create index if not exists idx_connections_addressee on public.connections(addressee_id);
create index if not exists idx_messages_pair on public.messages(sender_id, receiver_id, created_at desc);

-- Habilitar Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.opportunities enable row level security;
alter table public.projects enable row level security;
alter table public.project_applications enable row level security;
alter table public.connections enable row level security;
alter table public.messages enable row level security;

-- Políticas base sugeridas
create policy "Perfiles públicos de lectura" on public.profiles for select using (true);
create policy "Usuario edita su propio perfil" on public.profiles for update using (auth.uid() = id);
create policy "Oportunidades públicas de lectura" on public.opportunities for select using (true);
create policy "Usuario publica sus oportunidades" on public.opportunities for insert with check (auth.uid() = author_id);
create policy "Proyectos públicos de lectura" on public.projects for select using (true);
create policy "Conexiones visibles por participantes" on public.connections for select using (auth.uid() = requester_id or auth.uid() = addressee_id);
create policy "Mensajes visibles por participantes" on public.messages for select using (auth.uid() = sender_id or auth.uid() = receiver_id);
create policy "Enviar mensajes como emisor" on public.messages for insert with check (auth.uid() = sender_id);
