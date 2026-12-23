# Samurai Cash

Bilingual affiliate site for Samurai Cash. English is the default language. Russian is available at `/ru`.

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

Copy `.env.example` and leave values empty to keep placeholders:

- `NEXT_PUBLIC_AFFILIATE_REGISTER_URL`
- `NEXT_PUBLIC_AFFILIATE_LOGIN_URL`
- `NEXT_PUBLIC_TELEGRAM_MANAGER`
- `NEXT_PUBLIC_ANALYTICS_SRC`
- `REGISTRATION_BACKEND_URL`

If the registration backend is unset, the form shows a not-connected error. A success state appears only when that backend confirms the application.

## Commercial terms on the site

Only the terms confirmed for this version are published: Revenue Share 60–80%, automatic daily USDT payouts, minimum payout $30, referral commission 5%, and individually approved GEOs.
