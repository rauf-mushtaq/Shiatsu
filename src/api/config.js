// Central configuration for the Drupal connection.
// Once the Drupal backend is reachable, set VITE_DRUPAL_BASE_URL and adjust
// the content type / field names below to match the site's actual schema
// (visible at <site>/jsonapi once the JSON:API module is enabled).

export const DRUPAL_BASE_URL = (import.meta.env.VITE_DRUPAL_BASE_URL || '').replace(/\/$/, '');
export const JSONAPI_PREFIX = import.meta.env.VITE_DRUPAL_JSONAPI_PREFIX || '/jsonapi';
export const USE_SAMPLE_DATA = !DRUPAL_BASE_URL;

// Map of app concepts -> Drupal JSON:API resource + field machine names.
export const SCHEMA = {
  practitioner: {
    resource: 'node/practitioner',
    fields: {
      name: 'title',
      town: 'field_town',
      postcode: 'field_postcode',
      bio: 'body',
      qualifications: 'field_qualifications',
      phone: 'field_phone',
      email: 'field_email',
      website: 'field_website',
      lat: 'field_latitude',
      lng: 'field_longitude',
      modalities: 'field_style',
    },
    sort: 'title',
  },
  course: {
    resource: 'node/course',
    fields: {
      title: 'title',
      school: 'field_school',
      location: 'field_location',
      startDate: 'field_start_date',
      level: 'field_level',
      summary: 'body',
      link: 'field_link',
    },
    sort: 'field_start_date',
  },
  event: {
    resource: 'node/event',
    fields: {
      title: 'title',
      date: 'field_date',
      location: 'field_location',
      summary: 'body',
      link: 'field_link',
    },
    sort: 'field_date',
  },
  news: {
    resource: 'node/article',
    fields: { title: 'title', date: 'created', summary: 'body' },
    sort: '-created',
  },
};
