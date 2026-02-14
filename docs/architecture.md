# LabourGo Architecture

## Core modules
- Auth with OTP scaffold and JWT.
- Worker discovery by skill, name, and nearest distance.
- Booking lifecycle with realtime socket updates.
- Payment orchestration with Razorpay/Stripe abstraction.
- Wallet, commission split, tip support, withdrawals.
- Admin analytics, verification, commission control.

## MongoDB collections
- `users`
- `workerprofiles`
- `bookings`
- `reviews`
- `appconfigs`
- `disputes`

## Realtime events
- `job_request`
- `booking_status`
- `tracking:update`
- `chat:message`
- `booking_completed`

## Implemented sample flow
1. Rahul selects Plumber.
2. Nearby workers list includes Suresh (4.8⭐, ₹250/hr).
3. Booking created and pushed to Suresh.
4. Suresh accepts and tracking updates start.
5. Job completed; Rahul pays via UPI; commission split executed; both can rate.
