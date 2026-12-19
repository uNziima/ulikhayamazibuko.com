# Launching the new site

The current site already runs on Cloudflare, as the Worker **ulikhayamazibuko-com**, and ulikhayamazibuko.com already points at it. Launching replaces that Worker's code with the new site. The address, the DNS and KwaBafundi's records don't change, so there's no downtime.

Do the parts in order. Nothing changes for visitors until Part 6.

Run every command in Git Bash, **inside the project folder**:

```bash
cd ~/ulikhayamazibuko.com
git pull
npm install
```

Time needed: about 45 minutes.

---

## Part 1. Turn off Cloudflare's own Git builds

Cloudflare is linked straight to the GitHub repo and builds **every branch** with `npx wrangler deploy`, which deploys to the live site. GitHub now does this job instead, and only after every test passes, so the Cloudflare link has to go. (It's also why you've been getting "build failed" emails.)

- [ ] In Cloudflare: **Workers & Pages > ulikhayamazibuko-com > Settings > Builds**.
- [ ] Next to Git repository, choose **Disconnect** and confirm.

This only stops Cloudflare building from GitHub. The live site keeps running.

## Part 2. Connect your laptop and create the database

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

## Part 3. Turnstile (the human check on the form)

- [ ] In Cloudflare, open **Turnstile**, then **Add widget**.
- [ ] Name: `ulikhayamazibuko.com`. Hostname: `ulikhayamazibuko.com`. Mode: **Managed**.
- [ ] Copy the **site key** (public) and the **secret key** (private). Keep both somewhere safe for Parts 5 and 6.

## Part 4. Enquiry emails

The form emails `ulikhayamazibuko@gmail.com` from `enquiries@ulikhayamazibuko.com`.

- [ ] In Cloudflare, go to **Compute > Email Service > Email Routing**, open **Destination addresses**, add `ulikhayamazibuko@gmail.com`.
- [ ] Open the verification email in Gmail and click the link.
- [ ] Go to **Compute > Email Service > Email Sending**, choose **Onboard Domain**, pick ulikhayamazibuko.com, then **Add records and onboard**. Its records go on a separate `cf-bounce` subdomain, so they don't touch KwaBafundi's records or anything else.

Emails to your own verified address are free on the Free plan.

## Part 5. Let GitHub deploy for you

**A Cloudflare API token:**

- [ ] In Cloudflare, open your profile, **API Tokens**, **Create Token**, use the **Edit Cloudflare Workers** template.
- [ ] Under Permissions, add **Account, D1, Edit**.
- [ ] Under Zone Resources, choose ulikhayamazibuko.com. Create it and copy the token (it's shown once).
- [ ] Copy your **Account ID** from the right side of any Workers page.

**In GitHub,** open the repo, **Settings**:

- [ ] **Environments**, **New environment**, name it `production`.
- [ ] **Secrets and variables > Actions > Secrets**: add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- [ ] Same page, **Variables** tab: add `TURNSTILE_SITE_KEY` with the site key from Part 3.

## Part 6. Go live

- [ ] On GitHub, open a pull request from `rebuild/next` into `main`. The checks run on it.
- [ ] When they're green, **merge** it. In the repo's **Actions** tab, a run starts with two jobs: the checks (about 5 minutes), then **Deploy to Cloudflare**. The deploy creates the enquiries table, builds the site, replaces the old version and adds **www**, which redirects to the main address.
- [ ] As soon as the deploy is green, save the Turnstile secret on the Worker. It asks you to paste the secret key from Part 3; it never goes in the code:

```bash
npx wrangler secret put TURNSTILE_SECRET_KEY
```

The message form only works once this is set, so do it straight after the deploy. (Cloudflare doesn't accept secrets on the old site, which is files only, so it can't be done earlier.)

**Optional,** for a higher GitHub limit on "Latest commits": create a fine-grained GitHub token with read-only access to public repos, then run `npx wrangler secret put GITHUB_TOKEN`. Without it the section still works; GitHub allows 60 requests an hour and the site makes about 5.

Always deploy through GitHub, not `npm run deploy` on your laptop: the live Turnstile site key lives in GitHub, and a laptop build would use the test key from `.env.local`.

## Part 7. Check it

- [ ] ulikhayamazibuko.com shows the new site, with the padlock.
- [ ] www.ulikhayamazibuko.com and /services.html land on the new pages.
- [ ] kwabafundi.ulikhayamazibuko.com still works.
- [ ] Send yourself a message from Services. It arrives in Gmail, and this lists it: `npm run enquiries`
- [ ] Work shows "Latest commits".
- [ ] Paste the address into WhatsApp: the preview shows your photo and name.
- [ ] Google Search Console: submit `https://ulikhayamazibuko.com/sitemap.xml`.

---

### If something goes wrong

| What you see | Likely cause |
| --- | --- |
| The deploy fails with an authentication error | The API token is missing the D1 permission or the zone |
| The form always says the human check failed | The secret isn't saved yet (Part 6), or the site key in GitHub doesn't match it |
| Messages save but no email arrives | The Gmail address isn't verified, or Email Sending isn't onboarded (Part 4) |
| Latest commits is missing | GitHub was unreachable or rate-limited; it comes back within the hour |
| "Build failed" emails from Cloudflare keep coming | Part 1 isn't done |

**To go back to the old site:** in Cloudflare, **Workers & Pages > ulikhayamazibuko-com > Deployments**, open the menu on the last version from before the launch and choose **Rollback**. It takes effect in seconds.
