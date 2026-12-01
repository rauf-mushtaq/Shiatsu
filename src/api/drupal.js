import { DRUPAL_BASE_URL, JSONAPI_PREFIX, SCHEMA, USE_SAMPLE_DATA } from './config.js';
import * as sample from './sampleData.js';

// Normalises a Drupal field value (text with format, links, dates, plain values).
function plain(value) {
  if (value == null) return '';
  if (Array.isArray(value)) return value.map(plain).filter(Boolean);
  if (typeof value === 'object') {
    if ('processed' in value) return stripHtml(value.summary || value.processed);
    if ('value' in value) return value.value;
    if ('uri' in value) return value.uri.replace(/^internal:/, DRUPAL_BASE_URL);
  }
  return value;
}

function stripHtml(html = '') {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent || '').trim();
}

function mapItem(type, item) {
  const { fields } = SCHEMA[type];
  const out = { id: item.id };
  for (const [key, drupalField] of Object.entries(fields)) {
    out[key] = plain(item.attributes?.[drupalField]);
  }
  if (out.lat) out.lat = Number(out.lat);
  if (out.lng) out.lng = Number(out.lng);
  return out;
}

async function jsonapi(path, params = {}) {
  const url = new URL(`${DRUPAL_BASE_URL}${JSONAPI_PREFIX}/${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, { headers: { Accept: 'application/vnd.api+json' } });
  if (!res.ok) throw new Error(`Drupal responded ${res.status} for ${path}`);
  return res.json();
}

export async function list(type, { limit = 50 } = {}) {
  if (USE_SAMPLE_DATA) return sample[type] || [];
  const { resource, sort } = SCHEMA[type];
  const data = await jsonapi(resource, {
    'filter[status]': 1,
    sort,
    'page[limit]': limit,
  });
  return data.data.map((item) => mapItem(type, item));
}

export async function get(type, id) {
  if (USE_SAMPLE_DATA) return (sample[type] || []).find((x) => x.id === id) || null;
  const data = await jsonapi(`${SCHEMA[type].resource}/${id}`);
  return mapItem(type, data.data);
}

// Great-circle distance in miles.
export function milesBetween(a, b) {
  const R = 3958.8;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// UK postcode -> coordinates via the free postcodes.io service.
export async function geocodePostcode(postcode) {
  const res = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode.trim())}`);
  if (!res.ok) throw new Error('Postcode not found');
  const { result } = await res.json();
  return { lat: result.latitude, lng: result.longitude };
}
