This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Mail configuration

The contact, product enquiry, and newsletter forms support SMTP and Resend. Choose one provider and configure its variables in the live server's **server-side** environment settings:

### SMTP (default)

Set `MAIL_PROVIDER=smtp` (or omit it), `MAIL_HOST`, `MAIL_USER`, and `MAIL_PASS`. `MAIL_PORT` defaults to `465`; use `465` with `MAIL_SECURE=true` or `587` with `MAIL_SECURE=false`. `MAIL_FROM` defaults to `MAIL_USER`, `MAIL_TO` defaults to `MAIL_USER`, and `MAIL_BCC` is optional. The sender must be authorized by the mail provider.

- Google Workspace/Gmail: `MAIL_HOST=smtp.gmail.com`; `MAIL_PASS` must be a Google App Password, not the normal account password. App Passwords require 2-Step Verification.
- Hostinger Email: use `MAIL_HOST=smtp.hostinger.com`, port `465` with secure TLS or port `587` with STARTTLS, and the full mailbox address/password. Confirm the SMTP host shown in the Hostinger email account settings.

### Resend (recommended for serverless hosts)

Set `MAIL_PROVIDER=resend`, `RESEND_API_KEY`, `MAIL_FROM`, and `MAIL_TO`. Verify the sender domain/address with Resend first. This uses HTTPS and does not require SMTP ports or `MAIL_HOST`, `MAIL_USER`, or `MAIL_PASS`.

### Hosting requirements

- Vercel can run this Next.js API route. Set variables in the **Production** environment and redeploy; use Resend if the SMTP provider or network blocks outbound SMTP.
- Hostinger must run the app as a Next.js/Node.js application for `/api/mail` to execute. A static file upload cannot run the route; configure environment variables in the Node app and restart/redeploy it.
- GitHub is a source repository, not an application server. GitHub Pages serves static files and cannot run this API route. Deploy the Next.js app to Vercel or a Node.js host such as Hostinger. A GitHub Actions workflow can deploy the app, but it does not itself host the API.

Keep credentials server-side; never use `NEXT_PUBLIC_` prefixes or commit secrets. Production and preview environments need their own variables. The API returns safe `details` for missing or malformed configuration; mail-provider send failures are logged server-side without logging credentials.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
