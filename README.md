# Omnirexis website — PRODUCTION

This is the only live marketing site.

- Domain: https://www.omnirexis.co.uk
- Repo: rosstguk-dev/omnirexis-website
- Vercel project: omnirexis-website

Do not edit rosstguk-dev/Omnirexis for site changes. That repo is a leftover twin and does not serve www.

## Marketing site checks

Run `npm ci`, then `npm run dev`. In another terminal, run
`node scripts/check-marketing.mjs` with Playwright Chromium installed, or
`BROWSER_CHANNEL=chrome node scripts/check-marketing.mjs` with local Chrome.
The check exercises navigation, the enquiry example, the free check form and
its retry flow at mobile and desktop sizes. It intercepts `/api/enquiry` and
does not deliver messages. Real submissions use the existing webhook or
Resend configuration in `server/api/enquiry.post.ts`.

`public/media/sprint*.webp` are two sizes of a custom particle render based on
the [CC0 MakeHuman base mesh](https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md).
`public/media/flow.webp` is the companion point-wave graphic. Both are served
locally; no 3D runtime is required.
