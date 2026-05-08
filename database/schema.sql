create extension if not exists vector;
create extension if not exists "uuid-ossp";

create table if not exists stores (
  id text primary key,
  name text not null,
  address text,
  created_at timestamptz default now()
);

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  full_name text not null,
  role text not null check (role in ('owner','admin','manager','employee')),
  store_ids text[] not null default '{}',
  active boolean default true,
  must_change_password boolean default true,
  created_at timestamptz default now()
);

create table if not exists products (
  id text primary key,
  name text not null,
  brand text,
  sku text,
  style_number text,
  model_name text,
  color text,
  category text,
  description text,
  price text,
  inventory text,
  images text[],
  store_availability text[] default '{Chamblee,Duluth}',
  active boolean default true,
  notes text,
  created_at timestamptz default now()
);

create table if not exists product_vectors (
  id uuid primary key default uuid_generate_v4(),
  product_id text references products(id) on delete cascade,
  embedding vector(512),
  created_at timestamptz default now()
);

create table if not exists shifts (
  id text primary key,
  employee_id uuid references profiles(id),
  day text,
  shift_date date,
  start_time time,
  end_time time,
  store_id text references stores(id),
  role text,
  notes text,
  created_at timestamptz default now()
);

create table if not exists availability_submissions (
  id uuid primary key default uuid_generate_v4(),
  employee_id uuid references profiles(id),
  week_start date not null,
  availability jsonb not null,
  notes text,
  status text default 'submitted',
  submitted_at timestamptz default now()
);

create table if not exists time_off_requests (
  id uuid primary key default uuid_generate_v4(),
  employee_id uuid references profiles(id),
  start_date date,
  end_date date,
  reason text,
  status text default 'pending',
  manager_note text,
  decided_by uuid references profiles(id),
  decided_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists announcements (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  body text not null,
  store_target text default 'all',
  created_by uuid references profiles(id),
  created_at timestamptz default now()
);

alter table stores enable row level security;
alter table profiles enable row level security;
alter table products enable row level security;
alter table product_vectors enable row level security;
alter table shifts enable row level security;
alter table availability_submissions enable row level security;
alter table time_off_requests enable row level security;
alter table announcements enable row level security;
