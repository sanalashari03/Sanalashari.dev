# Sanalashari.dev

Portfolio of **Sana Lashari — Senior Full Stack Engineer & AI Engineer**.
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Pages

`/` home · `/about` · `/projects` (+ `/projects/[slug]`) · `/case-studies` (+ `/[slug]`) ·
`/services` (+ `/[slug]`) · `/skills` · `/experience` · `/contact` · `/legal/privacy` · `/legal/terms`
plus `sitemap.xml`, `robots.txt` and a generated Open Graph image.

## Where to edit content

| What | File |
| --- | --- |
| Name, headline, bio, links, experience, education | `src/data/profile.ts` |
| Live projects & case studies | `src/data/projects.ts` |
| Skills, services, process, FAQ | `src/data/portfolio-content.ts` |
| GitHub repos (fetched live, hourly; fallback list here) | `src/data/github.ts` |
| **Client testimonials (real reviews only)** | `src/data/testimonials.ts` |
| Profile photo | put it at `public/images/profile.jpg`, then set `avatarImage` in `profile.ts` |

## Contact form

The form posts to `/api/contact`, which sends the inquiry to your Gmail with **Nodemailer**
and emails the client an automatic thank-you reply.

1. Turn on 2-Step Verification for sana.lashari03@gmail.com.
2. Google Account → Security → **App passwords** → create one (name it "Portfolio") → copy the 16 characters.
3. Copy `.env.example` to `.env.local` and fill in:
   ```
   GMAIL_USER=sana.lashari03@gmail.com
   GMAIL_APP_PASSWORD=xxxxxxxxxxxxxxxx
   ```
4. Add the same two variables in Vercel → Settings → Environment Variables, then redeploy.

Never commit `.env.local`. Until these are set, the form falls back to FormSubmit.

## Deploy

Push to GitHub and import the repo in Vercel — no extra configuration needed.
Update `siteUrl` in `src/data/profile.ts` if your domain differs from `https://sanalashari.dev`.

## Google Analytics 4 & Search Console

1. Create a GA4 property at analytics.google.com → copy the Measurement ID (`G-XXXXXXXXXX`).
2. In Google Search Console add `https://sanalashari.dev`, choose **HTML tag** verification and copy only the `content="…"` value.
3. Put both in `.env.local` and in Vercel → Settings → Environment Variables:
   `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` and `NEXT_PUBLIC_GSC_VERIFICATION=…`, then redeploy.
4. In Search Console → Sitemaps, submit `sitemap.xml`.
5. In GA4 → Admin → Events, mark `generate_lead` as a **Key event** to count contact-form inquiries.

## AI chatbot

The "Ask me anything" assistant (bottom corner) calls `/api/chat`.
- **Basic mode (default):** answers common questions (services, projects, stack, experience, hiring) from the site's own data, in English or Arabic. No setup needed.
- **AI mode:** add `LLM_API_KEY` (and optionally `LLM_BASE_URL`, `LLM_MODEL`) to `.env.local` / Vercel. The model only answers from the portfolio data, replies in the visitor's language, and the key stays on the server.

## English / Arabic

The **EN | عربي** switch in the navbar translates the whole site to Arabic with Google Translate,
switches the layout to right-to-left and loads an Arabic font (IBM Plex Sans Arabic).
Technology names, the brand and code stay untranslated (`notranslate`).
