# Samurai Cash

Bilingual affiliate site for Samurai Cash. English is the default language. Russian is available at `/ru`.

Visitors contact the affiliate manager on Telegram at [@MonetSupport](https://t.me/MonetSupport). The manager registers the partner. The site has no visitor login or registration form.

## Run

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`. The root redirects to `/en`, or to `/ru` if that language was saved.

Production:

```bash
npm run build
npm start
```

## Configuration

Copy `.env.example` and set:

- `NEXT_PUBLIC_ANALYTICS_SRC` — optional analytics script URL.

Contact buttons and the `/en/contact` and `/ru/contact` pages open `https://t.me/MonetSupport`.

## Commercial terms on the site

Only the terms confirmed for this version are published: Revenue Share 60–80%, automatic daily USDT payouts, minimum payout $30, referral commission 5%, and individually approved GEOs.
