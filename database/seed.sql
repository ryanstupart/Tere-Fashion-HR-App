insert into stores (id, name, address) values
('chamblee','Chamblee','3289 Chamblee Dunwoody Rd'),
('duluth','Duluth','4440 Satellite Blvd Suite C')
on conflict do nothing;

-- Auth users should be created in Supabase Auth, then matching profiles should be inserted using the auth user UUIDs.
-- Demo credentials requested:
-- tere / Tere123!, ryan / Ryan123!, martha / Martha123!, dicarlis / Dicarlis123!, beverly / Beverly123!, rosy / Rosy123!, maria / Maria123!, arbelia / Arbelia123!
