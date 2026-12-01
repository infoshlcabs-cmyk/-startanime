# StartAnime

Watch-order tracker for eight long anime franchises. Progress stays in the browser. The canonical site is [https://startanime.com](https://startanime.com). Until that domain points here, use the free host you deploy this build to.

## Run locally

```bash
npm ci
npm run dev
```

The dev server listens on port 4187. `npm run build` writes a static site to `dist/`.

## Pages

- `/` franchise list, search, continue, backup code
- `/watch-order/<franchise>/` Essential, Complete, and movies/extras, with progress and a time calculator
- `/watch-order/<franchise>/<entry>/` only for titles with their own placement argument. Other old title URLs redirect to that page or to the franchise.
- `/filler/<franchise>/` for Naruto, One Piece, and Bleach, citing Anime Filler List. Mixed episodes are excluded.
- `/what-to-watch-before/<slug>/` prerequisite paths for specific films and seasons that are actually in the catalog
- `/chronological-order/<franchise>/` only where story order and release order differ
- `/filler/<franchise>/` only when a row is tagged filler and marked verified. None are, yet.
- `/about/`, `/contact/`, `/privacy/`

Contact mail is `infoshlcabs@gmail.com`. There is no account and no password.

## Catalog sync

`node scripts/sync-anilist.mjs` refreshes episode counts, durations, status, and air dates from the AniList API. If a related title is airing, unreleased, or dated this year and is not already listed, the script appends it as **not reviewed**. It does not put that title on the Essential path.

Essential order lives in `scripts/emit-catalog.mjs`. Re-running that file rebuilds the editorial catalog from the December 2026 snapshot. The weekly job does not run it.

GitHub Actions runs the sync every Monday at 06:17 UTC (`.github/workflows/update-catalog.yml`) and commits when something changed. That schedule starts after the repository is on GitHub and Actions is enabled. Connect that same repository to Cloudflare Pages or Netlify so the commit rebuilds the public site.

IndexNow is `scripts/indexnow.mjs`. The key file is `public/8f3c2a91e7b64d05a1c8e6f04d2b7a19.txt`. The action pings `https://startanime.com` only when the repository variable `INDEXNOW_PING` is `true`, and only after a catalog diff. Leave it unset until the domain serves this site. Do not point IndexNow at a preview tunnel.

`/sitemap.xml` is the urlset. `robots.txt` allows Googlebot and Bingbot and names that sitemap. `lastmod` is `2026-12-01` for this edition. Change it when the content changes, not on every rebuild.

## Domain later

Do not change nameservers away from GoDaddy unless you mean to. After the free host shows you its project hostname, add:

Cloudflare Pages, once the project exists:

| Type | Host | Value |
| --- | --- | --- |
| CNAME | `www` | `<project>.pages.dev` |
| CNAME | `@` | `<project>.pages.dev` |

GoDaddy may reject a CNAME on `@`. If it does, use the A/AAAA records shown in the Cloudflare Pages custom-domain screen for the apex, and keep the `www` CNAME. In the host, redirect `www` to `https://startanime.com`.

Google Search Console, after DNS serves this site: add a **Domain** property for `startanime.com`. Verification is a TXT record, not a Business Profile.

| Type | Host | Value |
| --- | --- | --- |
| TXT | `@` | `google-site-verification=<token from Search Console>` |

Paste the same token into `gscVerificationToken` in `site.config.ts` if you also want the meta tag. Leave it empty until then. Do not submit the sitemap until `https://startanime.com` is this site and not a parked page.
