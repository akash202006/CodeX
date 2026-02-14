# LabourGo

Rapido-style hyperlocal worker-customer platform with three apps:
- **Mobile app (React Native + Expo)** for customers and workers
- **Backend API (Node.js + Express + MongoDB + Socket.io)**
- **Admin panel (React + Vite)**

## Monorepo structure

- `backend/` - REST APIs, realtime events, payments, wallet logic
- `mobile/` - Customer + Worker app with multilingual support (Hindi/English)
- `admin/` - Admin dashboard for verification, commissions, categories, disputes
- `docs/` - Architecture and API quick references

## Key features shipped
- OTP-style auth flow scaffold
- Worker categories, search, nearby listing
- Booking lifecycle (request → accept/reject → start/end → completed)
- Live tracking events via Socket.io
- In-app chat (booking room)
- Ratings/reviews and tip support
- Referral credits model
- Emergency worker flag
- Verified worker badge
- Multilingual UI (Hindi + English)
- Admin commission configuration + worker verification queue

## Quick start

### 1) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 2) Mobile app (Expo)
```bash
cd mobile
npm install
npm run start
```

### 3) Admin panel
```bash
cd admin
npm install
npm run dev
```

## Production hardening checklist
- Replace mock OTP with provider (Firebase Auth/Twilio)
- Configure Razorpay/Stripe keys and webhook verification
- Add role-aware auth refresh tokens + device binding
- Enable object storage (S3/Cloudinary) for ID proofs/portfolio
- Add observability (Sentry, OpenTelemetry, structured logs)
- Add integration tests + load testing
