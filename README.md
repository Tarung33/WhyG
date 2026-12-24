# WhyG studio

Use Node 24 and npm ci. Run npm run dev for the React app, npm run build for TypeScript, Vite and static SEO output, then npm run preview to serve dist. Preview and dev do not run the email function. Use Vercel CLI with vercel dev for full-stack local testing.

## Release checklist

1. Take a backup. Review this snapshot against main on a separate branch. Set Node 24, Vite, npm run build and dist in Vercel. Keep api/enquiry.js at project root under api. Do not use an all-path SPA rewrite that bypasses per-page metadata.
2. Copy .env.example to .env.local. Configure the same values separately in Vercel. VITE_SITE_URL is the public origin. VITE_EMAIL and VITE_WHATSAPP (country code and digits only) enable public links. VITE values are public. Never place secrets there.
3. Set RESEND_API_KEY, ENQUIRY_FROM (verified sender) and ENQUIRY_TO (recipient) for email. Configure both UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN for shared throttling. Otherwise limits are per warm instance. Confirm the trusted proxy IP header for any other host. Add platform abuse controls for public traffic.
4. Check the team, photography availability, contact channels, data practices and terms. Request a preview deployment only after approval. Test real inbox receipt, failure states, links, mobile QR scanning and a deep link before promoting. No payment or booking provider is connected. These are simulations.
5. Run node api.test.mjs for mocked API checks. With preview running on port 4173 run npx playwright install chromium then node exhibition.cjs, node interactions.cjs and node smoke.cjs. CHROME optionally points to a system executable. Review console results and screenshots in /tmp. No ESLint configuration existed upstream.

## Editing

src/studio.ts contains the navigation, page descriptions, city, social links, team, services, industries, projects and intake choices. Keep array ordering stable because relationships use zero-based indices. Append a service with a unique slug, question, items and request flag. Add its preview to Demo.tsx, update grouping, count and problem mappings in Explore.tsx and add any industry references. For new work append a project with slug, name, type, copy, service ids and photo number. Add a demo index in Work and concept styles in index.css. Replace concept labelling only after obtaining client permission. SEO routes are generated from these collections by seo.mjs. Update descriptions when changing navigation. Pricing is intentionally absent.

App.tsx handles full-document navigation and errors. Engine.tsx draws the intro and question. Story.tsx contains the process, ownership, company and Labs. Brief.tsx handles enquiry state. The retired product modules are removed. Original logos are retained. mark.webp and share.png derive from the originals. Fontsource supplies local Geist and Instrument Sans. Photos are Unsplash stock for illustrative use only. See photos.txt for original IDs in industry order, using https://images.unsplash.com/photo-ID and https://unsplash.com/license. The comparison uses CSS grading. No images represent clients or the team.

Run node interactions.cjs against the local preview for a theme, service and portfolio walkthrough. The browser checks are local only. The smoke script sends dummy details to localhost and should only run against the static preview. The symbols font is a DejaVu Sans subset. See public/DejaVu-license.txt.

## The world inside a question

Engine.tsx maps native scrolling to seven camera stops. Drag sideways, use the left and right arrows or select a chapter marker. Type WHY outside interactive elements to toggle the experimental view. The original wordmark is cropped into sign.webp. The intro runs once per tab and respects reduced motion.

Sculpture.ts builds the cutaway with Three.js. Desktop uses antialiasing and higher pixel density. Narrow screens and devices with fewer than six logical cores use a capped canvas. Reduced motion, data saver, very low core count and WebGL failure switch to the pre-rendered chapter views. To regenerate them, install Chromium for Playwright, then run node render.cjs. The CHROME environment variable can specify a local Chromium executable.

Use /contact for a quick enquiry, /start-project for a guided brief, and /playground for the comparison tool. Email delivery requires the server configuration above. Enquiries go to the configured inbox. There is no separate CRM database.
