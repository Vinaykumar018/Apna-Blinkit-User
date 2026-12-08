# Customer App and Backend Integration Plan

**Last reviewed:** 2026-12-08  
**App repo:** `Vinaykumar018/Apna-Blinkit-User`  
**Backend repo:** `Vinaykumar018/Apna-Blinkit-Backend`, branch `feat/docs-alignment`  
**Status:** app UI prototype; API connection is not implemented yet.

This plan is the handoff point for continuing work from another laptop. In this workspace the backend
contract is at `../backend/docs/API.md`; when the repositories are cloned elsewhere, open `docs/API.md`
in the paired backend clone. Keep this plan and [`TRACKER.md`](TRACKER.md) current as features land.

## Product rules

- Launch is **Bilhaur first**, through local partner shops. Do not show Kannauj as launch-ready unless
  backend data says it is live.
- Browse shop-first: the customer chooses a serviceable address/zone, chooses a shop, then browses that
  shop's products. A product appears once within a shop. Global search may return it for multiple shops;
  show the shop name on every result.
- Add a pack using its `listingId`; the backend cart is the source of truth for prices, availability,
  stock and quantities.
- One cart may contain up to four shops. Checkout creates one checkout, one delivery fee and one rider,
  with one store order per shop.
- Do not invent ratings, distances, discounts, payment methods, delivery fees or service zones when the
  API has no value for them.
- Use development credentials and the development database only. Never put database URLs, Supabase
  secret/service keys, JWT secrets or admin passwords in this app, an `EXPO_PUBLIC_*` variable, or docs.

## Backend contract

Full contract: `backend/docs/API.md` in the paired backend clone. Routes below are under `/api/v1`.

| Feature | Routes |
|---|---|
| Authentication | `POST /auth/register/customer`, `POST /auth/login` (`app: "customer"`), `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/me` |
| Service areas | `GET /service-areas` |
| Public browse | `GET /categories`, `GET /stores?zoneId=`, `GET /stores/:id`, `GET /stores/:id/products`, `GET /search?q=&zoneId=` |
| Addresses | `GET/POST /customer/addresses`, `GET/PATCH/DELETE /customer/addresses/:id`, `POST /customer/addresses/:id/default` |
| Cart | `GET/DELETE /customer/cart`, `PUT/DELETE /customer/cart/items/:listingId` |
| Checkout | `POST /customer/checkout/quote`, `POST /customer/checkout` |
| Orders | `GET /customer/orders`, `GET /customer/orders/:id` |

Responses use `{success, message, data, meta, error}`. Money is integer paise. Errors carry
`error.code`, `error.message` and optional `error.fields`. Store products contain `packs`, including
`listingId`, `variantId`, pack name and prices. Product/category pictures use `imageUrl`/`imageUrls`.

## Constraints and dependencies

- Current development config has no `ORDER_PAYMENT_METHODS` and no `DELIVERY_FEE_PAISE`; checkout is
  blocked. Do not set sample commercial values just to make the UI proceed.
- Keep checkout UI able to render quote blockers such as `PAYMENT_NOT_SET` and `DELIVERY_FEE_NOT_SET`
  until payment/COD rules and the delivery-fee amount are approved and configured in development.
- Backend per-checkout delivery codes are implemented in local work with migration `010` applied to the
  development DB, but the change has not been re-tested or pushed. Validate and push it before the app
  depends on `delivery.otp`.
- SMS/password reset remain disabled pending D-020. Password registration/login is available.
- Image upload/read/delete was verified against the development Supabase bucket; the app only consumes
  the public image URLs returned by the backend.

## Implementation phases

### 0. API foundation

- Keep Axios; support emulator and physical-device base URLs.
- Define typed envelope, pagination metadata and structured backend errors.
- Correct endpoint constants to actual customer routes.
- Add typed API functions and consistent loading, empty, offline and API-error handling.

**Exit:** the app can reach the local development backend and safely parse success/error envelopes.

### 1. Customer authentication

- Add sign-in and customer registration screens and route gating.
- Login sends `{phone, password, app: "customer"}`; accept email too if supported by the form.
- Store access and refresh tokens in SecureStore, never Redux or AsyncStorage.
- On 401, make one shared refresh call, save both rotated tokens and retry once. If refresh fails,
  clear the session and return to sign-in. Support logout and `/auth/me`.

**Exit:** registration, sign-in, session restore, refresh and sign-out work against development.

### 2. Delivery location and saved addresses

- Load towns/zones from `/service-areas`; default launch to live Bilhaur data.
- Add address list/create/edit/delete/default. Persist the selected address locally, but fetch and
  validate serviceability from the backend.
- Use the address `zoneId` for store/search calls. Handle `NOT_SERVICEABLE` with a zone selection flow.

**Exit:** a signed-in customer can choose an active Bilhaur zone and manage an address there.

### 3. Shop-first home, categories and catalogue

- Replace hardcoded towns, stores and product cards with backend data.
- Load categories, serviceable shops and each selected shop's products/packs.
- Show shop open/order-accepting state, item count and categories from API fields. Do not display fake
  star ratings or distances.
- Show product/category images with a placeholder for `null` URLs.
- Search by query and `zoneId`; identify the shop beside every cross-shop result.

**Exit:** customer can browse shops, filter by category, search, select a pack and add its `listingId`.

### 4. Backend cart and quote

- Replace local `cartQuantities` as the source of truth with `/customer/cart` and listing-based updates.
  Redux may cache UI state but must reconcile with server responses.
- Group cart items by shop; show backend prices, availability, stock and line/shop problems.
- Handle the four-shop limit and `INSUFFICIENT_STOCK`, `NOT_AVAILABLE` and `TOO_MANY_SHOPS` while
  refreshing the cart from the server.
- Request a quote for the selected address and render blockers clearly.

**Exit:** cart and quote show current backend data and blockers accurately.

### 5. Checkout, order history and delivery status

- Enable placement only when development payment/fee settings are approved and configured.
- Send quoted `expectedTotalPaise` and a stable per-attempt `idempotencyKey`.
- Show the checkout's per-shop orders, address snapshot, statuses, rider and delivery code.
- Hide the code after delivery; never pass it into rider-facing components.
- Handle price changes, unavailable items, stock errors and disabled-checkout blockers.

**Exit:** order placement through delivery proof works in development after business settings and OTP
implementation have been validated.

### 6. Integration hardening

- Cover token expiry/refresh, app restart, weak network, duplicate taps, empty results, changed stock,
  price changes and serviceability changes.
- Add automated tests for API mapping/state reducers and keep secrets out of logs.
- Confirm Android emulator, iOS simulator (if available) and a physical phone can reach the backend.

**Exit:** a second developer can reproduce setup and integrated screens contain no mock API data.

## Local network setup

Set `EXPO_PUBLIC_API_BASE_URL` in the ignored local `.env` to the backend's `/api/v1` URL:

- Android emulator: `http://10.0.2.2:5000/api/v1`
- iOS simulator: `http://localhost:5000/api/v1`
- Physical phone: `http://<development-computer-LAN-IP>:5000/api/v1`

The phone and backend computer must be on a network that allows access to port 5000. Restart Expo after
changing `.env`; never commit that file.

## Continue on another laptop

1. Clone this app repo and the backend repo separately. For backend, use branch `feat/docs-alignment`.
2. Read this plan and [`TRACKER.md`](TRACKER.md) first.
3. Configure backend `.env` locally with the **development** DB and secrets. Never use production values.
4. In backend, run `npm ci`, `npm run migrate:status`, then `npm run dev`. Apply migrations only after
   confirming the target is the development DB.
5. In the app, run `npm ci`, copy `.env.example` to `.env`, set the device-specific API URL above, then
   run `npx expo start`.
6. Before checkout work, review business decisions and confirm backend changes were pushed. The local
   per-order OTP change is not on the remote branch yet.
