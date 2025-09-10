# EIMdamoudy Admin (Standalone)
- Full control: Products, Orders, Settings, Stats
- Login for admin only (JWT)
- Connect to the SAME DATABASE as the store

## Setup
1) Copy `.env.example` → `.env` and set `DATABASE_URL` + JWT secrets.
2) `npm i`
3) `npm run prisma:dev`
4) Seed admin: `npm run seed`  → Admin: `admin@eimdamoudy.com / Admin@123456`
5) `npm run dev` → open `http://localhost:3001` (or any port you choose)

You can deploy this on a separate domain (e.g., admin.eimdamoudy.com).
