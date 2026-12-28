## Staging Deployment Rule

Production is deployed from `main` through Cloudflare Pages Git integration. Staging is a direct Cloudflare Pages deployment to the `staging` branch of the `eclectic-byte` project, served at `https://staging.eclectic-byte.pages.dev`.

After pushing a finished feature or bugfix branch, deploy it to staging and verify the staging build before merging:

1. Push the finished branch to `origin`.
2. From the finished branch, run `npm run deploy:staging`. This builds with the production `SITE_URL` fallback and uploads `dist` with `wrangler pages deploy dist --project-name=eclectic-byte --branch=staging`.
3. Verify the changed route at `https://staging.eclectic-byte.pages.dev` serves the new build and expected content.
4. If the staging deploy fails or the route is wrong, fix it before merging.
5. Only merge to `main` after the staging check passes.
