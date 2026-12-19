# Launching on Cloudflare

A one-time setup that moves the site from Netlify to Cloudflare Workers. The domain is already registered with Cloudflare, so its DNS is already there and there's no nameserver change. Do the parts in order. The old site stays live on Netlify until Part 7, so nothing breaks while you work.

Run every command in Git Bash, **inside the project folder**:

```bash
cd ~/ulikhayamazibuko.com
git pull
npm install
```

Time needed: about an hour.

---

## Part 1. Write down what you have now

Before changing anything, record the current DNS so nothing gets lost.

- [ ] In Cloudflare, open ulikhayamazibuko.com, then **DNS > Records**, and screenshot the list.
- [ ] Find the records for **ulikhayamazibuko.com** (shown as `@`) and **www**. These point at Netlify now. You'll remove them in Part 7, not before.
- [ ] Find the record for **kwabafundi**. Leave it alone: KwaBafundi must keep working.
- [ ] Note any **MX** or **TXT** records (email, Google verification). Leave those alone too.

## Part 2. Nothing to do

Because you bought the domain on Cloudflare, it's already active there. Skip to Part 3.

## Part 3. Connect your laptop and create the database

```bash
npx wrangler login
npx wrangler d1 create ulikhayamazibuko-enquiries
```

- [ ] `wrangler login` opens the browser. Allow it.
- [ ] The second command prints a `database_id`. Open `wrangler.jsonc`, replace `00000000-0000-0000-0000-000000000000` with it, save.
- [ ] Commit it:

```bash
git add wrangler.jsonc
git commit -m "chore: point at the live enquiries database"
git push
```

The database id isn't a secret; it only works with your Cloudflare login.

## Part 4. Turnstile (the human check on the form)

- [ ] In Cloudflare, open **Turnstile**, then **Add widget**.
- [ ] Name: `ulikhayamazibuko.com`. Hostname: `ulikhayamazibuko.com`. Mode: **Managed**.
- [ ] Copy the **site key** (public) and the **secret key** (private).
- [ ] Save the secret on the Worker. It asks you to paste it; it never goes in the code:

```bash
npx wrangler secret put TURNSTILE_SECRET_KEY
```

If it says the Worker doesn't exist yet, run it again after Part 7.

Keep the site key for Part 6.

## Part 5. Enquiry emails

The form emails `ulikhayamazibuko@gmail.com` from `enquiries@ulikhayamazibuko.com`. The domain is already on Cloudflare, so this works straight away.

- [ ] In Cloudflare, go to **Compute > Email Service > Email Routing**, open **Destination addresses**, add `ulikhayamazibuko@gmail.com`.
- [ ] Open the verification email in Gmail and click the link.
- [ ] Go to **Compute > Email Service > Email Sending**, choose **Onboard Domain**, pick ulikhayamazibuko.com, then **Add records and onboard**. Its records go on a separate `cf-bounce` subdomain, so they don't touch your other records.

Emails to your own verified address are free on the Free plan.

## Part 6. Let GitHub deploy for you

**A Cloudflare API token:**

- [ ] In Cloudflare, open your profile, **API Tokens**, **Create Token**, use the **Edit Cloudflare Workers** template.
- [ ] Under Permissions, add **Account, D1, Edit**.
- [ ] Under Zone Resources, choose ulikhayamazibuko.com. Create it and copy the token (it's shown once).
- [ ] Copy your **Account ID** from the right side of any Workers page.

**In GitHub,** open the repo, **Settings**:

- [ ] **Environments**, **New environment**, name it `production`.
- [ ] **Secrets and variables > Actions > Secrets**: add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- [ ] Same page, **Variables** tab: add `TURNSTILE_SITE_KEY` with the site key from Part 4.

**Optional,** for a higher GitHub limit on "Latest commits": create a fine-grained GitHub token with read-only access to public repos, then run `npx wrangler secret put GITHUB_TOKEN`. Without it the section still works; GitHub allows 60 requests an hour and the site makes about 5.

## Part 7. Go live

- [ ] On GitHub, open a pull request from `rebuild/next` into `main`. The checks run on it.
- [ ] When they're green, **merge** it. In the repo's **Actions** tab, a new run starts with two jobs: the checks first (about 5 minutes), then **Deploy to Cloudflare**.
- [ ] When **Deploy to Cloudflare** starts, go to Cloudflare, **DNS > Records**, and delete the `@` and `www` records that point at Netlify (from Part 1). Cloudflare won't attach the new site to a name that still points somewhere else. Waiting until now keeps the old site up for as long as possible; it's offline only for the last couple of minutes of the deploy.
- [ ] When the deploy goes green, the new site is live on ulikhayamazibuko.com and www.
- [ ] If Part 4's `secret put` failed earlier, run it now.

Always deploy through GitHub, not `npm run deploy` on your laptop: the live Turnstile site key lives in GitHub, and a laptop build would use the test key from `.env.local`.

## Part 8. Check it

- [ ] ulikhayamazibuko.com loads, with the padlock.
- [ ] www.ulikhayamazibuko.com and /services.html land on the new pages.
- [ ] kwabafundi.ulikhayamazibuko.com still works.
- [ ] Send yourself a message from Services. It arrives in Gmail, and this lists it: `npm run enquiries`
- [ ] Work shows "Latest commits".
- [ ] Paste the address into WhatsApp: the preview shows your photo and name.
- [ ] Google Search Console: submit `https://ulikhayamazibuko.com/sitemap.xml`.

## Part 9. Tidy up Netlify

- [ ] In the Netlify site, **Site configuration > Build & deploy**, **Stop builds**, so pushes to `main` stop building there.
- [ ] In the Netlify site, **Domain management**, remove ulikhayamazibuko.com and www.
- [ ] After a week with no problems, delete the Netlify site. The domain stays with Cloudflare, so nothing else changes.

---

### If something goes wrong

| What you see | Likely cause |
| --- | --- |
| The deploy fails with an authentication error | The API token is missing the D1 permission or the zone |
| The deploy says the hostname already has DNS records | The `@` or `www` record from Part 1 is still there: delete it and re-run the job in Actions |
| The form always says the human check failed | The secret wasn't saved (Part 4), or the site key in GitHub doesn't match it |
| Messages save but no email arrives | The Gmail address isn't verified, or Email Sending isn't onboarded (Part 5) |
| Latest commits is missing | GitHub was unreachable or rate-limited; it comes back within the hour |

To go back to the old site at any point, recreate the `@` and `www` records from your Part 1 screenshot. They're also in Netlify under **Domain management**.
