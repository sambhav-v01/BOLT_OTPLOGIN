INSERT INTO users (email, first_name, last_name, login_code)
VALUES ('demo@example.com', 'Demo', 'User', '004821')
ON CONFLICT (email) DO NOTHING;
