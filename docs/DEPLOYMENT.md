# Deployment

## Where it runs
GitHub Pages, from the repository `olga-manuilova`. Address: `https://olgamanuilova-coder.github.io/olga-manuilova/`.
The repository is **private**. On a free plan GitHub Pages needs a public repository; making it public is the owner's
decision (it contains no private material: `npm run check:content` scans the build).

## What gets deployed
Only APPROVED and PUBLISHED content. While the identity is not approved, the public build is a neutral holding page;
deploying it publishes nothing personal. Approve content first (see `CONTENT_BACKLOG.md`).

## Release steps (owner)
0. Add the repository secret `PRIVATE_DENYLIST` (Settings → Secrets and variables → Actions): the private names to
   keep off the site, comma-separated. The checks warn if it is missing.
1. Review the pull request and the private preview. Approve content in `CONTENT_BACKLOG.md`.
2. Merge the pull request into `main`.
3. Settings → Pages → Source: **GitHub Actions**.
4. Make the repository public, or use a plan that allows Pages on a private repository.
5. Actions → **Deploy to GitHub Pages** → Run workflow → type `PUBLISH`.

The deploy workflow runs only by hand, only from `main`, and runs the build, the content scan and the tests first.

## Moving to a custom domain later
1. Buy the domain (owner decision). 2. Add DNS records as GitHub documents for Pages (to-verify against GitHub's
current documentation at the time). 3. In repository variables set `SITE_URL=https://<domain>` and `BASE_PATH` to empty.
4. Add `public/CNAME` with the domain. 5. Settings → Pages → Custom domain, tick Enforce HTTPS. 6. Run the deploy.
No page code changes: every link goes through `u()`.

## Rollback
Run the deploy workflow from an earlier commit of `main`, or revert the merge commit and deploy again.

## robots.txt and sitemap
Crawlers read `robots.txt` only at a domain root, so on the project subpath it has no effect; the sitemap is linked from
every page head instead. After the move to a custom domain, `robots.txt` (with its `Sitemap:` line) takes effect.
