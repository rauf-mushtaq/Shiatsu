# Drupal backend setup

The app reads public content through Drupal core's **JSON:API** module (read-only).

## 1. Enable JSON:API (core)
```bash
drush en jsonapi serialization -y
```
In *Configuration → Web services → JSON:API*, keep **"Accept only JSON:API read operations"** selected.
Then visit `https://<site>/jsonapi` to see the available resources.

## 2. Allow the app's domain (CORS)
In `web/sites/default/services.yml` (or a `services.local.yml` included on Platform.sh):

```yaml
parameters:
  cors.config:
    enabled: true
    allowedHeaders: ['content-type', 'authorization', 'accept']
    allowedMethods: ['GET', 'OPTIONS']
    allowedOrigins: ['https://app.shiatsusociety.org', 'http://localhost:5173']
    exposedHeaders: false
    maxAge: 600
    supportsCredentials: false
```

## 3. Map the content types and fields
Open `src/api/config.js` and set each `resource` and field machine name to match the site:

| App concept   | Default assumption     | Check in Drupal at                       |
|---------------|------------------------|------------------------------------------|
| Practitioner  | `node/practitioner`    | Structure → Content types (or user profiles) |
| Course        | `node/course`          |                                          |
| Event         | `node/event`           |                                          |
| News          | `node/article`         |                                          |

If practitioners are Drupal **users** or **profiles** instead of nodes, change `resource` to e.g.
`user/user` or `profile/practitioner`.

**Location search:** "nearest first" needs latitude/longitude on each practitioner. If the site uses
the Geofield or Address module, map those fields. If not, they can be geocoded from postcodes.

## 4. Privacy
Only expose fields practitioners have agreed to make public. Use the **JSON:API Extras** module to
disable resources and fields the app doesn't need, especially on user entities.

## 5. Member sign-in (phase 2)
Install `drupal/simple_oauth` and create a public OAuth client (Authorization Code + PKCE) for the app.
This enables in-app login for listing edits, renewals and CPD logging.
