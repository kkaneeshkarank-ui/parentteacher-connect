# Deployment guide

Publish this folder as a static site with `index.html` at the root. No build command or environment variables are needed.

## GitHub Pages

1. Push the contents of `outputs/` to a GitHub repository (or configure the repository's Pages source to the `outputs` directory if your host supports that layout).
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the default branch and `/ (root)`, then save.
4. Open the Pages URL after the deployment completes.

## Netlify

1. Choose **Add new site → Import an existing project** and connect the repository.
2. Leave the build command empty.
3. Set the publish directory to the repository root if it contains these files, or `outputs` if deploying from the workspace root.
4. Deploy and check the generated URL.

## Vercel

1. Import the repository in Vercel and choose **Other** as the framework preset.
2. Leave the build command empty.
3. Set the output directory to `.` when the repository root contains this project, or `outputs` from the workspace root.
4. Deploy and check the generated URL.

## Notes before sharing

The demo uses localStorage, so data changes are local to each browser. Demo authentication is not secure, and payments/email are simulated. A production portal needs server-side identity, authorization, shared persistence, and real payment and email integrations.
