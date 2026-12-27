# Market Zone (standalone)
Node 18+ and PostgreSQL. Environment: DATABASE_URL, SESSION_SECRET (random, 24+ characters). Keep both out of Git.
Run: npm install && npm start. Tables are created on first start.
Not included: password reset, chat, notifications, blocking users, profile photos, admin (reports are stored in the reports table). Photos are stored in the database.
