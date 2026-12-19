# Launching on Cloudflare

A one-time setup that moves ulikhayamazibuko.com from Netlify to Cloudflare. Do the parts in order. The old site stays live on Netlify until Part 7, so nothing breaks while you work.

Run every command in Git Bash, **inside the project folder**:

```bash
cd ~/ulikhayamazibuko.com
git pull
npm install
```

Time needed: about an hour of your time, plus waiting for DNS (minutes to a day).

---

## Part 1. Write down what you have now

Before changing anything, record the current DNS so nothing gets lost.

- [ ] In Netlify, open **Domains**, then ulikhayamazibuko.com, and screenshot every DNS record.
- [ ] Look for the record behind **kwabafundi.ulikhayamazibuko.com**. KwaBafundi must keep working after the move.
- [ ] Look for any **MX** or **TXT** records (email, Google verification). They must come across too.
- [ ] Note where the domain was **bought**: through Netlify, or another registrar (Domains.co.za, Afrihost, GoDaddy, Namecheap…). The last part of Part 2 depends on it.

## Part 2. Create the Cloudflare account and add the domain

- [ ] Sign up at dash.cloudflare.com (the Free plan is enough).
- [ ] Choose **Add a domain**, type `ulikhayamazibuko.com`, pick the **Free** plan.
- [ ] Cloudflare scans and imports your DNS records. Compare them with your Part 1 screenshots and add anything missing, especially the KwaBafundi record.
- [ ] Delete the imported records for `ulikhayamazibuko.com` and `www` that point at Netlify. The Worker adds its own when it deploys in Part 7.
- [ ] Cloudflare shows you **two nameservers** (like `name.ns.cloudflare.com`). Change the domain to use them:
  - **Bought somewhere else:** log in at that registrar, find "Nameservers", replace the current ones with Cloudflare's two.
  - **Bought through Netlify:** there's no button for this. Post on answers.netlify.com asking them to set the nameservers for ulikhayamazibuko.com to your two Cloudflare ones, and say you're keeping the domain registered with Netlify.
- [ ] Wait for the email from Cloudflare saying the domain is **active**. Carry on with Parts 3 to 6 meanwhile.

Between the nameserver change and Part 7, the main address may briefly show nothing. If you'd rather avoid even that, do the nameserver change right before Part 7.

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

The form emails `ulikhayamazibuko@gmail.com` from `enquiries@ulikhayamazibuko.com`. This needs the domain active on Cloudflare (end of Part 2).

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

Only once the domain shows **Active** in Cloudflare.

- [ ] On GitHub, open a pull request from `rebuild/next` into `main`. The checks run on it.
- [ ] When they're green, **merge** it. GitHub creates the enquiries table, builds the site and deploys it to ulikhayamazibuko.com and www.
- [ ] Watch it under the repo's **Actions** tab. It takes about 5 minutes.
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
- [ ] After a week with no problems, delete the Netlify site. If the domain is registered through Netlify, keep the domain itself and its auto-renew on.

---

### If something goes wrong

| What you see | Likely cause |
| --- | --- |
| The deploy fails with an authentication error | The API token is missing the D1 permission or the zone |
| The deploy says the domain isn't on the account | Part 2 isn't finished: the domain isn't active yet |
| The form always says the human check failed | The secret wasn't saved (Part 4), or the site key in GitHub doesn't match it |
| Messages save but no email arrives | The Gmail address isn't verified, or Email Sending isn't onboarded (Part 5) |
| Latest commits is missing | GitHub was unreachable or rate-limited; it comes back within the hour |

To go back to the old site at any point, point the nameservers back to Netlify's.
