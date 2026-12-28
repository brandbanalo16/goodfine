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

The contact, product enquiry, and newsletter forms send mail through SMTP. Configure these variables in the deployment platform's server-side environment settings, then redeploy:

- `MAIL_HOST`: SMTP server hostname.
- `MAIL_PORT`: SMTP port (`465` for implicit TLS or `587` for STARTTLS; defaults to `465`).
- `MAIL_SECURE`: optional `true` or `false`; when omitted, TLS is enabled automatically for port `465`.
- `MAIL_USER` and `MAIL_PASS`: SMTP account and password or provider-issued app password.
- `MAIL_FROM`: optional verified sender address; defaults to `MAIL_USER`.
- `MAIL_TO`: optional recipient address; defaults to `MAIL_USER`.
- `MAIL_BCC`: optional blind-copy recipient.

Set the variables for the production environment (and preview environments if needed). Keep credentials server-side; do not use `NEXT_PUBLIC_` prefixes or commit them to source control. SMTP access must be enabled by the mail provider, and the `MAIL_FROM` address must be authorized for the account.

For Google Workspace or Gmail, use `MAIL_HOST=smtp.gmail.com`, `MAIL_PORT=465`, and `MAIL_SECURE=true`. `MAIL_USER` should be the full mailbox address, and `MAIL_PASS` must be a Google App Password (not the normal account password); App Passwords require 2-Step Verification. Use the same mailbox for `MAIL_FROM` unless the sender is an authorized alias.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
