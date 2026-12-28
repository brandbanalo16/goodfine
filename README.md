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

The contact, product enquiry, newsletter, quote, and product-detail forms send through the Next.js Node.js API route using Nodemailer and SMTP.

1. Copy `.env.example` to `.env.local`.
2. Set `SMTP_USER` and `SMTP_PASS` to the sending mailbox and its app password; set `MAIL_TO` to the receiving inbox.
3. For Gmail, enable 2-Step Verification and create an App Password. Use `smtp.gmail.com`, port `465`, and `SMTP_SECURE=true`. For port `587`, use `SMTP_SECURE=false` (STARTTLS).
4. Restart the local server after changing environment variables.

Keep `.env.local` and all real credentials out of GitHub. `.env.local` is ignored by Git; `.env.example` contains placeholders only.

### Deployment

- **Vercel:** add all six variables from `.env.example` under Project Settings → Environment Variables for the Production environment, then redeploy. Add them to Preview separately if needed.
- **Node.js hosting:** configure the same variables in the host's server-side environment and restart/redeploy the Next.js application. SMTP access to the selected host/port must be allowed.
- **GitHub:** GitHub is version control/CI, not the mail runtime. GitHub Pages cannot run this API route. Deploy the Next.js app to Vercel or another Node.js host; if GitHub Actions deploys it, put secrets in the deployment target's environment rather than source files.

The API validates fields, escapes HTML, uses the customer's valid email as `Reply-To`, rejects honeypot submissions, and limits each IP to five valid attempts per ten minutes per warm Node.js process. This in-memory limit is best-effort on serverless platforms because separate function instances do not share memory.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
