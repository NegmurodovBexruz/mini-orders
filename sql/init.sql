create table if not exists orders (
  id bigint generated always as identity primary key,
  retailcrm_order_id text unique not null,
  order_number text,
  customer_name text,
  phone text,
  status text,
  total_amount numeric,
  currency text,
  created_at timestamp,
  notified boolean default false,
  inserted_at timestamp default now()
);