# Ikhambo

Infrastructure that lets any booking platform reach rural hosts over WhatsApp and SMS. The Ikhambo website is the demo and first customer.

Built for a tourism department hackathon; theme: Rural Inclusion (Community-Based Tourism).

## Status

| Part | State |
|---|---|
| Home page | Built |
| Booking page | Layout built; form in progress |
| Bridge (API) | Planned |
| Database | Planned |
| WhatsApp / SMS | Planned |

Listings, hosts and prices are placeholder data.

## Run it locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Stack

- **Now:** Next.js (App Router), React, JavaScript, Tailwind CSS, pnpm
- **Planned:** FastAPI, Supabase, Vercel, WhatsApp Cloud API, Africa's Talking (SMS)

## Planned booking flow

1. A visitor books an experience on a partner site.
2. The site calls `POST /v1/bookings` on the bridge.
3. The bridge saves the booking as pending and messages the host.
4. The host replies YES or NO.
5. The bridge updates the status and calls the partner back.

The repo will be split into `web/` (Next.js) and `bridge/` (FastAPI).
