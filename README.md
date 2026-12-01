# Shiatsu Society web app (PWA)

An installable, offline-capable web app for shiatsusociety.org. It reads content from the existing
Drupal site through JSON:API and deploys on Platform.sh.

**Features:**
- **Find a practitioner:** search by name, town or style. Entering a full UK postcode or tapping
  "Use my location" lists the nearest practitioners first.
- **Practitioner profiles** with Call, Email, Website and Map buttons.
- **Courses and training**, filterable by level.
- **Events**, each with an "Add to calendar" (.ics) button.
- **News** and **About shiatsu** pages.
- **Members' area**, which will link to Drupal sign-in (OAuth is planned).
- **Install and offline use:** add the app to your home screen. Pages you've already viewed still
  work offline.

## Run locally
```bash
npm install
cp .env.example .env   # leave VITE_DRUPAL_BASE_URL empty to use sample data
npm run dev
```
With no Drupal URL set, the app shows **clearly labelled fictional sample data**.

## Connect to Drupal
See [docs/DRUPAL_SETUP.md](docs/DRUPAL_SETUP.md). Field mapping is in `src/api/config.js`.

## Deploy
See [docs/PLATFORMSH.md](docs/PLATFORMSH.md).

## Structure
```
src/api/config.js      Drupal URL + content type/field mapping
src/api/drupal.js      JSON:API client, postcode geocoding, distance
src/api/sampleData.js  Fictional placeholder content
src/pages/             Screens
public/sw.js           Service worker (offline support)
.platform.app.yaml     Platform.sh app config
```
