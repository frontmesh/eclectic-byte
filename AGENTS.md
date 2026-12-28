## Staging Deployment Rule

Production is deployed from `main` through Cloudflare Pages.

After pushing a finished feature or bugfix branch, deploy it to staging and verify the staging build before merging:

1. Push the finished branch to `origin`.
2. Confirm Cloudflare Pages built the branch preview deployment. If the build does not start automatically, trigger it from the Cloudflare Pages dashboard.
3. Open the branch preview at `https://<branch-slug>.eclectic-byte.pages.dev/`, where `<branch-slug>` is the branch name with `/` replaced by `-`. For example, `feature/vatloom-live-page` is served at `https://feature-vatloom-live-page.eclectic-byte.pages.dev/`.
4. Verify the changed route renders the expected content. If the preview returns 404 or the build fails, fix the staging deployment before merging.
5. Only merge to `main` after the staging check passes.
