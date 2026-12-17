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

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Production setup (Vercel)

This project needs MongoDB Atlas + Cloudinary env vars in Vercel.

### Bible verses on invoices

The server retrieves verses from `https://bible-api.com` and caches each verse for 24 hours. No invoice or customer information is sent to the service. If it is unavailable, the invoice is generated without the verse and the user is notified.

### Environment variables

Add these variables in **Vercel → Project Settings → Environment Variables**:

```bash
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<db>?retryWrites=true&w=majority

CLOUDINARY_CLOUD_NAME=<your-cloud-name>
CLOUDINARY_API_KEY=<your-api-key>
CLOUDINARY_API_SECRET=<your-api-secret>
```

### Atlas network access

If you get `MongooseServerSelectionError`, allow Vercel access in Atlas:

1. Go to Atlas **Security → Network Access** (or **IP Access List**).
2. Add `0.0.0.0/0` (temporary/simple option) or a stricter range.
3. Confirm your Atlas DB user has access to your database.

### Why Cloudinary

Vercel server filesystem is not persistent for uploads. This app uploads model images to Cloudinary from API routes, so images remain available after deploys/restarts.
