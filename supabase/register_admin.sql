-- =============================================================================
-- Register Single Authorized Administrator
-- =============================================================================
-- Run this in Supabase SQL Editor AFTER creating your admin user in:
-- Supabase Dashboard -> Authentication -> Users -> Add User (Create new user)
-- Replace the email below with your exact admin email.

INSERT INTO public.admin_users (user_id, email)
SELECT id, email
FROM auth.users
WHERE email = 'alifmustaqim018@gmail.com'
LIMIT 1
ON CONFLICT (user_id) DO NOTHING;
