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

## Enquiries

The message form (opened by every "Ask about" button and by Say hi) posts to `/api/enquiries`. The server checks the fields, checks the visitor with Cloudflare Turnstile, saves the enquiry to a D1 database and emails a notification through Cloudflare Email Service. Only a name, a reply address and the message are kept, never an IP address.

- `npm run enquiries` lists the latest 20 enquiries from the live database.
- `npm run db:migrate` applies new files in `migrations/` to the live database.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/site.ts` | Contact details, nav and social links |
| `src/content/services.ts` | Every UM Freelance price. Change a price here and it's right everywhere |
| `src/lib/package-fit.ts` | The rules behind "Which package fits?" |
| `src/lib/enquiry.ts` | The message form's rules, shared by browser and server |
| `src/app/api/enquiries/route.ts` | Saves enquiries and sends the email |
| `migrations/` | The enquiries table, as numbered SQL scripts |
| `src/components/` | Header, contact sheet, footer, the paper flow and rail |
| `src/app/globals.css` | Colours (Ink and clay), the flowing background and motion |
| `public/business-clarity-demo.html` | The sample Business Clarity dashboard, served as it is |

Old `.html` addresses from the previous static site redirect to their new pages (see `next.config.ts`).

## Accessibility

Keyboard focus is always visible, the contact sheet and phone menu close with Escape and hand focus back, every icon button has a label, and all motion stops when the visitor asks for reduced motion.

## Licence

MIT, see [LICENSE](LICENSE).
