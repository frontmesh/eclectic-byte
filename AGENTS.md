## Staging Deployment Rule

Production is deployed from `main` through Cloudflare Pages. There is no separate staging project or `staging` branch; staging uses the Cloudflare Pages preview deployment for each branch.

After pushing a finished feature or bugfix branch, deploy it to staging and verify the staging build before merging:

1. Push the finished branch to `origin`.
2. Confirm Cloudflare Pages built the preview deployment by running `wrangler pages deployment list --project-name eclectic-byte` and finding the row for the branch with `Environment` set to `Preview` and a completed status. If the build does not start automatically, trigger it from the Cloudflare Pages dashboard.
3. Open the deployment URL from that row, in the form `https://<deployment-id>.eclectic-byte.pages.dev/`. Do not rely on `<branch-slug>.eclectic-byte.pages.dev`; some branches return 404 at the branch alias even when the deployment itself works.
4. Verify the changed route renders the expected content. If the deployment URL returns 404 or the build fails, fix the staging deployment before merging.
5. Only merge to `main` after the staging check passes.
