# Linda Donkers – Diamond Yoga & 2LovingHands

Website for Linda Donkers: Kundalini Yoga, gong meditation, holistic massages and Ayurveda travels to India (Deurne, Antwerp), with online booking, Stripe payments and an admin panel.

- Dutch (nl-BE) by default, English via the NL | EN toggle (saved in the browser, or `?lang=en`)
- React + Vite + TypeScript, Tailwind CSS v4, Framer Motion, Lenis smooth scroll
- Vercel Functions (`api/`) + Turso (SQLite) + Stripe + Resend for bookings
- Only Linda's own photos (AI images from the old site removed)

## Develop

```bash
npm install
cp .env.example .env.local   # set at least ADMIN_PASSCODE (8+ characters)
npm run dev      # site + /api functions; data goes to a local SQLite file in ./data
npm run build    # typecheck (site + api) + production build in dist/
```

## Bookings, payments & admin

- **Admin panel – how it is organised:**
  - **Today** (first screen): the next 7 days (classes with who booked, appointments with their time), new bookings since the last visit, and a "Needs your attention" list (customers waiting for a time, treatments without weekly hours, online sessions without a link, packages not on sale) with one-click fixes. WhatsApp buttons everywhere.
  - **Sessions**: filter (massages & healings, yoga classes, events, online, hidden) and search; appointments first, classes grouped by week. "+ New session" starts with "What do you want to add?" (your regular sessions as buttons) and shows only the fields that matter; English texts, class-card link and places are under "More options". Duplicate / cancel / delete are under "More"; the standard-schedule sync and the destructive reset are under "Tools".
  - **Massage & healing hours**: tick treatments, set days and start times once (or "fill a whole day"), save for all of them; fix prices that differ from the standard; add missing 60/90-min versions in one click. API: `POST /api/admin/sessions {action:"setAvailability", ids, availability}`.
  - **Bookings**: coming up / past / all, search, CSV. Adding a booking yourself for an appointment uses the same free-time calendar as the website.
- **Admin panel:** `/admin` (not linked anywhere), log in with `ADMIN_PASSCODE`. Linda creates any kind of session there: yoga, gong, workshop, massage, healing, online, retreat. For each one she sets the date, time (Belgian time), venue or online link, duration, number of places, max people per booking and the price. She can also repeat a session weekly, duplicate it, hide or publish it, and cancel it (everyone gets a full refund and an email). Per session she can see the bookings, add bookings herself (WhatsApp or cash), cancel a booking with a refund and export a CSV.
- **Website:** `/boeken` is the booking page (3 steps: choose → free day & time → details & pay). The calendar shows availability up front: green days have free times (with the count), grey days are fully booked, blank days have no session; the first free day is selected straight away and a "Next free time" button books it in one tap. Massages with 60 and 90 minute sessions show as one treatment with a duration choice. Old `/agenda` and `/agenda/:id` links redirect to `/boeken` (with the session selected). `/boeking/:ref` is the confirmation page, with a "Share on WhatsApp" button for Linda and self-cancellation.
- **Calendar for massages and healings:** only works for appointment sessions with **weekly availability** set in the admin (session form → weekly availability: weekdays + start times). Appointment sessions without it still work, but ask the customer for a preferred moment instead of showing a calendar. API: `GET /api/sessions?calendarFor=<id>&from=YYYY-MM-DD&to=YYYY-MM-DD` (max 62 days) returns the free times per day, checked against Linda's whole calendar.
- **Payments:** Stripe Checkout in EUR with Adaptive Pricing, so visitors see and pay the price in their own currency while Linda receives EUR. A place is held for 35 minutes while the customer pays. Capacity is enforced in one atomic SQL statement, so a session can't be overbooked.
- **Cancellation policy:** 48h or more before the session: 100% refund. 24–48h: 50%. Under 24h: 0%. Refunds go through Stripe automatically. If Linda cancels a session, everyone gets 100%.
- **Emails (Resend):** booking confirmation to the customer (with manage/cancel link and WhatsApp button) and a "new booking" email to Linda (`ADMIN_EMAIL`), plus cancellation emails. If Resend isn't configured, bookings still work and the emails are skipped (logged).

### Booking sections, discount codes & memberships

- **Booking tabs:** Massage, Healing, Yoga, Online (and Events when a gong evening, workshop or retreat is planned). Classes have fixed dates; massages and healings are booked **by appointment** (the customer pays and gives a preferred day/time, Linda confirms it). Every session has its own photo (pick one of Linda's photos in the session form, or upload one); photos are cropped on her face, not the middle of the picture.
- **Reset to standard schedule** (admin → Sessions): deletes every session nobody has booked and creates the regular offer from `shared/catalog.ts` (weekly classes for N weeks + the appointment sessions). Booked sessions are kept and listed.
- **Discount codes** (admin → Coupons): % or € off, valid for everything / a section / memberships, date range, total uses, uses per email, minimum amount. Entered on the booking form and on the membership form; checked again on the server at checkout. A use is reserved when checkout starts and released if the payment doesn't complete.
- **Massage prices & packages:** 60 min €100, 90 min €140 (`shared/catalog.ts`). Lomi Lomi Nui is only 90 min (`lomi`), Chi Nei Tsang only 60 min (`chinei`), M.E.R. 60 or 90 min (`mer-60`, `mer`). The old `lomi-60` and `chinei-90` sessions (and the Wednesday-morning class `yoga-group-wed`) are listed in `RETIRED_OFFERINGS`: hidden on the website and not bookable, existing bookings stay valid. Packages "3 massages + 1 free yoga class" (€420) and "5 massages + 1 free healing" (€600) are membership plans with a **free extra session**: after payment the customer gets a second card (1 yoga class / 1 healing, same end date). Admin → Memberships → "Add missing standard cards & packages" creates them; the free extra session can be set on any card.
- **Christmas:** from 1 November to 6 January the site shows Christmas gift cards (massage 60/90 min, healing €44). For a Christmas discount, create a code in admin → Coupons; customers enter it under "Have a gift card or discount code?".
- **Cash at the studio:** for in-person sessions (massage, healing, Kundalini Yoga classes) the booking form also offers "Pay cash at the studio". The booking is confirmed straight away without Stripe (`bookings.pay_at_studio = 1`, `amount_cents` is still to be paid); emails, the booking page and the admin show "to pay in cash". Online sessions can't be booked this way (`cash_not_available`).
- **Location & reviews:** Linda's studio address (`STUDIO_ADDRESS` in `shared/catalog.ts`) is shown with a small Google map on the home and contact pages (`src/components/LocationMap.tsx`), with buttons for the Google reviews and the route. Set `GOOGLE_REVIEWS_URL` in `src/data/site.ts` to the "Ask for reviews" link of the Diamond Yoga Google Business Profile to open the review form directly.
- **Testimonials:** add real quotes to `TESTIMONIALS` in `src/data/site.ts`; the section stays hidden while the list is empty.
- **Memberships** (admin → Memberships): Linda defines cards (price, number of sessions or unlimited, validity in days, which sessions it covers). Sold on `/beurtenkaarten` ("Class cards"; the old `/lidmaatschap` address still works) via Stripe; the buyer must be logged in. After payment the customer gets an email with the details. Logged-in customers see their cards and bookings on `/account`, and can choose "Pay with my membership" when booking (1 session off the card, returned when cancelled 48h+ before). Linda can also add a card for someone who paid cash, adjust sessions/end date, or cancel (with Stripe refund).
- **Gift cards** (`/cadeaubon`, admin → Gift cards): bought online via Stripe (€10–€1000, valid 1 year) or added by Linda. The code is emailed (to the recipient if given). It pays sessions and class cards: the balance is used first, Stripe pays the rest, and what is left stays on the card. Unpaid checkouts give the balance back; cancellations refund the gift card part onto the card by the same 100/50/0% policy. Every change is logged per card (admin → Gift cards → History).
- **Customer account** (`/account`): bookings split into Upcoming / Completed / Cancelled, a Refunds list (to the payment method, to a gift card, or a session back on a class card) and the customer's gift cards.
- **Login**: Supabase Auth, Google (Gmail) or an email login link. Supabase is only used for identity; all data stays in Turso. The API verifies the token with Supabase (`server/auth.ts`).

### Supabase setup (login)

1. Create a project at supabase.com. In Project Settings → API copy the **Project URL** and the **anon / publishable key** into `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Vercel, all environments), then redeploy.
2. Authentication → URL Configuration: Site URL `https://www.lindadonkers.com`, and add redirect URLs `https://www.lindadonkers.com/**` and `http://localhost:5173/**`.
3. Authentication → Sign In / Providers → **Google**: enable it with a Client ID and Secret from Google Cloud Console (APIs & Services → Credentials → OAuth client ID, type Web; authorised redirect URI = the callback URL Supabase shows, `https://<project>.supabase.co/auth/v1/callback`).
4. Email (magic link) works out of the box with Supabase's test mailer (low hourly limit). For production, set custom SMTP in Authentication → Emails (e.g. Resend's SMTP) so login emails come from lindadonkers.com.

API: `GET /api/sessions`, `POST /api/checkout`, `GET|POST /api/booking`, `POST /api/stripe-webhook`, `/api/admin/sessions`, `/api/admin/bookings`, `POST /api/coupon`, `GET /api/memberships`, `POST /api/membership-checkout`, `GET /api/account`, `/api/admin/coupons`, `/api/admin/memberships`. Shared server code is in `server/`.

### Go-live checklist

1. **Turso:** create a database at turso.tech, then set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`. The tables are created automatically.
2. **Stripe** (Linda's own account, test mode first):
   - In Settings → Payment methods, enable Cards, Bancontact, Apple Pay / Google Pay and iDEAL.
   - In Settings → Checkout, turn on Adaptive Pricing.
   - In Developers → Webhooks, add `https://www.lindadonkers.com/api/stripe-webhook` with the events `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed` and `checkout.session.expired`.
   - Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`.
3. **Resend:** add and verify the domain `lindadonkers.com` (DNS records). Then set `RESEND_API_KEY`, `EMAIL_FROM` (e.g. `Linda Donkers <bookings@lindadonkers.com>`) and `ADMIN_EMAIL`.
4. Set `ADMIN_PASSCODE` and `SITE_URL` in Vercel, then redeploy.
5. Book a test session with card `4242 4242 4242 4242`. After that, switch to the live keys and the live webhook secret.

## Where to change things

| What | File |
| --- | --- |
| All texts (NL + EN) | `src/i18n/content.ts` |
| Email, WhatsApp, socials, gallery list, location, massage prices on the site, testimonials | `src/data/site.ts` |
| Booking emails | `server/email.ts` |
| Refund policy | `server/bookings.ts` (`refundPercent`) + texts in `content.ts` |
| Admin panel | `src/admin/` |
| Regular offer, prices, default photos, standard membership cards | `shared/catalog.ts` |
| Colours & fonts | `src/index.css` (`@theme`) |
| Photos | `public/images/` (`name.webp` + `name-sm.webp`, max ~1600px) |
| Logo / favicon | `src/components/Logo.tsx`, `public/favicon.svg` |

## Deploy (Vercel)

Framework preset: Vite. `vercel.json` rewrites all routes except `/api/*` to `index.html`, so links like `/kundalini-yoga` work when opened directly. Add the environment variables from `.env.example`.
