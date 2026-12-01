# Deploying on Platform.sh

The PWA is a static site that Platform.sh builds (`npm ci && npm run build`) and serves from `dist/`.
It sits next to the existing Drupal app in the **same project**.

## Option A: subdirectory of the Drupal repository (recommended)

1. Copy this repository into the Drupal repo as `app/` (the folder containing `.platform.app.yaml`).
2. In the Drupal repo's `.platform/routes.yaml`, add a route for the app:

   ```yaml
   "https://app.{default}/":
     type: upstream
     upstream: "app:http"
   ```

3. Set the Drupal URL the app should read from (per environment):

   ```bash
   platform variable:create --level environment --environment <branch> \
     --name env:VITE_DRUPAL_BASE_URL --value "https://<drupal-env-url>" \
     --visible-build true --visible-runtime false
   ```

4. Push to a **non-production branch** first. Platform.sh creates a preview environment with its own URL.
   Test there, then merge.

## Option B: separate Platform.sh project
Use this repo as its own project, and add `.platform/routes.yaml`:

```yaml
"https://{default}/":
  type: upstream
  upstream: "app:http"
```

## Custom domain
Point e.g. `app.shiatsusociety.org` at the project and add it with `platform domain:add`.
