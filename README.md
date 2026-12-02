## Baseec Landing Page

This project now uses Next.js with Tailwind CSS (framework guide style setup).

### Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Kitchen Content Editor

Set `ADMIN_PASSWORD` and a random `JWT_SECRET` in `.env.local`, then sign in at `/kitchen/login`.
Use `/kitchen` to publish Projects, Teams, and Pricing Plans to the home page.

### Contact Form Email Setup

The contact form now sends submissions to your business inbox using SMTP.

Create a `.env.local` file in the project root:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-smtp-account@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-smtp-account@gmail.com
CONTACT_TO_EMAIL=baseecbase@gmail.com
CONTACT_RATE_LIMIT_MAX=5
CONTACT_RATE_LIMIT_WINDOW_MS=600000
```

Notes:
- For Gmail, use an App Password (not your normal account password).
- `CONTACT_TO_EMAIL` defaults to `baseecbase@gmail.com` if not set.
- `CONTACT_RATE_LIMIT_MAX` defaults to `5` requests per window.
- `CONTACT_RATE_LIMIT_WINDOW_MS` defaults to `600000` (10 minutes).

### Production

```bash
npm run build
npm run start
```

### Stack

- Next.js App Router
- Tailwind CSS via `@tailwindcss/postcss`
- Motion (`motion/react`) for section and interaction animation
- Nodemailer for contact email delivery

  
