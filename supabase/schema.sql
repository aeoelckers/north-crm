-- Esquema base para NORTH CRM en Supabase (PostgreSQL)

create table public.empresas (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  rubro text,
  tipo_cliente text,
  tamano text,
  ubicacion text,
  sitio_web text,
  notas text,
  creado_en timestamptz default now(),
  actualizado_en timestamptz default now()
);

create table public.contactos (
  id uuid primary key default gen_random_uuid(),
  empresa_id uuid references public.empresas(id) on delete set null,
  nombre text not null,
  cargo text,
  correo text,
  telefono text,
  fuente text,
  notas text,
  creado_en timestamptz default now()
);

create table public.oportunidades (
  id uuid primary key default gen_random_uuid(),
  empresa_id uuid references public.empresas(id) on delete set null,
  nombre_oportunidad text not null,
  descripcion_dolor text,
  hipotesis_solucion text,
  linea_negocio text,
  prioridad text,
  probabilidad text,
  tamano_estimado text,
  estado text,
  responsable text,
  proximo_paso text,
  fecha_proximo_paso date,
  creado_en timestamptz default now(),
  actualizado_en timestamptz default now()
);

create table public.actividades (
  id uuid primary key default gen_random_uuid(),
  oportunidad_id uuid references public.oportunidades(id) on delete cascade,
  tipo text,
  descripcion text,
  fecha timestamptz default now(),
  creado_por text
);

create table public.ideas (
  id uuid primary key default gen_random_uuid(),
  idea text not null,
  categoria text,
  potencial text,
  estado text,
  notas text,
  creado_en timestamptz default now()
);
