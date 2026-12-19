# ulikhayamazibuko.com

Personal site of Ulikhaya Mazibuko: software developer, founder of KwaBafundi and UM Freelance.

## Stack

- **Next.js 16** (App Router) with **TypeScript** and **Tailwind CSS 4**
- **Cloudflare Workers**, through the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare)
- Fonts served from this site (Bricolage Grotesque, Inter, JetBrains Mono), no Google requests

## Run it locally

```bash
npm install
npm run dev        # Next.js dev server on http://localhost:3000
npm run preview    # build for Workers and run it in Cloudflare's local runtime
```

Before the first local run, copy `.env.example` to `.env.local` and `.dev.vars.example` to `.dev.vars`, then run `npm run db:migrate:local` to create the local enquiries table.

Other scripts: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run deploy`.

## Tests

```bash
npm test           # unit tests (Vitest): prices, the package helper, form rules, GitHub feed
npm run test:e2e   # browser tests (Playwright) against the real Workers build
```

The browser tests start `npm run preview` themselves and run every page on a 1440 px desktop and a Pixel 7. They check for errors, run an axe WCAG 2.1 AA scan, hold each page under 650 KB on a first visit, and walk through the keyboard paths: Say hi, the phone menu, Work tabs, the package helper, the care plan slider, pausing the tool row, reduced motion and sending an enquiry. The first time, run `npx playwright install chromium`.

## Checks and deploys

`.github/workflows/ci.yml` runs lint, the type check, unit tests and browser tests on every push and pull request. A push to `main` that passes everything applies new database migrations and deploys to Cloudflare. It needs, in the repo's settings:

- secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`
- variable `TURNSTILE_SITE_KEY`
- an environment called `production`

[LAUNCH.md](LAUNCH.md) walks through the one-time Cloudflare setup.

## Enquiries

The message form (opened by every "Ask about" button and by Say hi) posts to `/api/enquiries`. The server checks the fields, checks the visitor with Cloudflare Turnstile, saves the enquiry to a D1 database and emails a notification through Cloudflare Email Service. Only a name, a reply address and the message are kept, never an IP address.

- `npm run enquiries` lists the latest 20 enquiries from the live database.
- `npm run db:migrate` applies new files in `migrations/` to the live database.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/site.ts` | Contact details, nav and social links |
| `src/content/projects.ts`, `about.ts`, `tools.ts` | Work case studies, the About story and the tool row |
| `src/content/services.ts` | Every UM Freelance price. Change a price here and it's right everywhere |
| `src/lib/package-fit.ts` | The rules behind "Which package fits?" |
| `src/lib/enquiry.ts` | The message form's rules, shared by browser and server |
| `src/app/api/enquiries/route.ts` | Saves enquiries and sends the email |
| `src/lib/github.ts` | "Latest commits" on Work, cached for an hour |
| `src/lib/structured-data.ts` | What search engines read about the person and UM Freelance |
| `src/og/` and `opengraph-image.tsx` files | The share preview images, drawn at build time |
| `migrations/` | The enquiries table, as numbered SQL scripts |
| `src/components/` | Header, contact sheet, footer, the paper flow and rail |
| `src/app/globals.css` | Colours (Ink and clay), the flowing background and motion |
| `public/business-clarity-demo.html` | The sample Business Clarity dashboard, served as it is |

Old `.html` addresses from the previous static site redirect to their new pages (see `next.config.ts`).

## Accessibility

Keyboard focus is always visible, the contact sheet and phone menu close with Escape and hand focus back, every icon button has a label, status is shown with a shape and a word (never colour alone), the moving tool row can be paused, and all motion stops when the visitor asks for reduced motion. The browser tests hold every page to WCAG 2.1 AA.

## Licence

MIT, see [LICENSE](LICENSE).
