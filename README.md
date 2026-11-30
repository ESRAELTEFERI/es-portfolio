# Esrael Teferi Tensay — Portfolio

Personal software engineering, AI research, and community leadership portfolio built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Quality Checks & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Contact Form Configuration

The contact form submits via EmailJS (`https://api.emailjs.com/api/v1.0/email/send`) using the public configuration preserved from the live portfolio, and can be overridden with public environment variables:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
```

## Deploying on Netlify

1. Push the repository to GitHub (`ESRAELTEFERI`).
2. Connect the repository in Netlify (or update the existing Netlify site connected to `https://esraelteferi-portfolio.netlify.app/`).
3. Netlify automatically detects Next.js and configures:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next` (handled by the Netlify Next.js Runtime)
4. (Optional) Add `NEXT_PUBLIC_EMAILJS_*` environment variables under **Site configuration -> Environment variables** if rotating EmailJS identifiers.
5. Replace `public/Esrael_teferi_Resume.pdf` once an updated CV PDF is finalized.
