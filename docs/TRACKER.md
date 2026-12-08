# Customer App Integration Tracker

**Last updated:** 2026-12-08  
**App branch:** `main`  
**Backend branch:** `feat/docs-alignment`  
**Overall:** 🟡 UI prototype ready for integration planning; backend integration not started.

Legend: ✅ complete · 🟡 in progress · ⬜ not started · ⛔ blocked by decision/dependency.

## Current handoff

- Expo/React Native/TypeScript starter and home UI exist.
- Home still uses hardcoded sample banners, stores, categories and products.
- Categories, Cart, Orders and Profile are placeholder routes.
- Axios client, API base URL config, SecureStore helpers, Redux store and a basic response type exist;
  no screen currently calls the backend.
- `API_ENDPOINTS` contains incomplete/mismatched paths (`/products`, `/cart`, `/orders`, generic
  `/auth/register`); fix them in Phase 0 before connecting screens.
- Backend reference: `backend/docs/API.md` in the paired backend clone. Backend migration 010 for
  per-checkout delivery codes is applied to dev but remains untested and unpushed.
- Checkout is currently blocked by unset development payment methods and delivery fee.

## Next task

**Phase 0: API foundation**

1. Define the complete API envelope, pagination metadata and structured error types.
2. Correct `src/config/apiEndpoints.ts` for auth, public browse, addresses, cart, checkout and orders.
3. Add typed request helpers that unwrap `data`, retain `meta`, and expose `error.code`/`error.fields`.
4. Document emulator and physical-device base URLs without committing `.env`.

**Acceptance:** feature work uses correct routes and one consistent success/error envelope handler.

## Feature tracker

| Status | Feature | Scope / dependencies |
|---|---|---|
| ✅ | Expo starter | Expo Router, TypeScript, Redux Toolkit, Axios, SecureStore helpers. |
| ✅ | Initial UI prototype | Home components and tab shell; data is still mock. |
| ✅ | Integration assessment and handoff docs | This tracker and [`INTEGRATION_PLAN.md`](INTEGRATION_PLAN.md). |
| ⬜ | Phase 0: API foundation | Endpoint map, envelope/error types, typed client and network setup. |
| ⬜ | Phase 1: authentication | Register/login, route gating, SecureStore token pair, single-flight refresh/logout. |
| ⬜ | Phase 2: zones and addresses | `/service-areas`; address CRUD/default; Bilhaur launch scope. |
| ⬜ | Phase 3: shop-first catalogue | Stores, categories, product packs, search and images; no invented rating/distance. |
| ⬜ | Phase 4: server cart and quote | Listing-ID lines, stock/availability errors, multi-shop cart (up to four). |
| ⛔ | Phase 5: checkout | Requires approved/configured delivery-fee and payment/COD rules. |
| ⬜ | Phase 6: orders and delivery status | Per-shop order statuses, rider details and customer-only checkout code. Backend OTP needs validation/push. |
| ⬜ | Phase 7: hardening | Refresh races, offline states, stock/price changes, device checks. |

## Decisions and invariants

- Launch: Bilhaur local partner shops; use active service area/zone data from backend.
- Browse shop-first. Search identifies each shop offer so add-to-cart always has a clear source.
- D-029/D-030: one cart may mix up to four shops; one checkout, one fee, one rider; one order per shop.
- API money is integer paise. Convert only for display; send paise back.
- Delivery OTP is customer-only. Never include it in rider/admin responses or logs.
- No production DB, Supabase service key, JWT secret, admin password, payment credential or private
  backend URL belongs in this app repo or public Expo config.
- Checkout waits on D-013 delivery-fee amount and D-017/D-019 payment policy/provider.
- SMS login/password reset waits on D-020.

## Resume commands

```powershell
npm ci
Copy-Item .env.example .env
# Set EXPO_PUBLIC_API_BASE_URL for emulator/simulator/phone; never commit .env
npx expo start
```

Start the backend separately with its development `.env`. See
[`INTEGRATION_PLAN.md`](INTEGRATION_PLAN.md) for paired-repository setup.
