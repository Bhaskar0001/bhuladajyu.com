import {
  fallbackArticles,
  fallbackDestinations,
  fallbackStays,
  fallbackTours,
} from '../data/fallbackData.js';
import { getFriendlyErrorMessage } from '../utils/friendlyError.js';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

async function parseJsonSafely(res) {
  const text = await res.text().catch(() => '');
  if (!text) return { parsed: null, hadBody: false, validJson: true };
  try {
    return { parsed: JSON.parse(text), hadBody: true, validJson: true };
  } catch {
    return { parsed: null, hadBody: true, validJson: false };
  }
}

async function request(path, options = {}) {
  const { context = 'general', timeoutMs = 20000, ...fetchOptions } = options;
  const url = `${API_BASE}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(fetchOptions.headers || {}),
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, { ...fetchOptions, headers, signal: controller.signal });
    const { parsed, hadBody, validJson } = await parseJsonSafely(res);
    const data = parsed && typeof parsed === 'object' ? parsed : {};

    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      err.details = data.details || [];
      err.message = getFriendlyErrorMessage(err, context);
      throw err;
    }

    if (!hadBody || !validJson) {
      const err = new Error(
        getFriendlyErrorMessage(new Error('Unexpected end of JSON input'), context)
      );
      err.status = res.status;
      throw err;
    }

    return data;
  } catch (err) {
    if (err?.status || err?.friendly) throw err;
    const wrapped = new Error(getFriendlyErrorMessage(err, context));
    wrapped.name = err?.name || 'Error';
    wrapped.friendly = true;
    throw wrapped;
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchDestinations(params = '') {
  try {
    const json = await request(`/api/destinations${params}`);
    if (Array.isArray(json.data) && json.data.length > 0) {
      return { data: json.data, live: true };
    }
    return { data: fallbackDestinations, live: false };
  } catch {
    return { data: fallbackDestinations, live: false };
  }
}

export async function fetchDestinationBySlug(slug) {
  try {
    const json = await request(`/api/destinations/${slug}`);
    return { data: json.data, live: true };
  } catch {
    const local = fallbackDestinations.find((d) => d.slug === slug);
    return { data: local || null, live: false };
  }
}

export async function fetchTours() {
  try {
    const json = await request('/api/tours');
    if (Array.isArray(json.data) && json.data.length > 0) {
      return { data: json.data, live: true };
    }
    return { data: fallbackTours, live: false };
  } catch {
    return { data: fallbackTours, live: false };
  }
}

export async function fetchTourBySlug(slug) {
  try {
    const json = await request(`/api/tours/${slug}`);
    return { data: json.data, live: true };
  } catch {
    const local = fallbackTours.find((t) => t.slug === slug);
    return { data: local || null, live: false };
  }
}

export async function fetchStays() {
  try {
    const json = await request('/api/stays');
    if (Array.isArray(json.data) && json.data.length > 0) {
      return { data: json.data, live: true };
    }
    return { data: fallbackStays, live: false };
  } catch {
    return { data: fallbackStays, live: false };
  }
}

export async function fetchStayBySlug(slug) {
  try {
    const json = await request(`/api/stays/${slug}`);
    return { data: json.data, live: true };
  } catch {
    const local = fallbackStays.find((s) => s.slug === slug);
    return { data: local || null, live: false };
  }
}

export async function fetchArticles() {
  try {
    const json = await request('/api/articles');
    if (Array.isArray(json.data) && json.data.length > 0) {
      return { data: json.data, live: true };
    }
    return { data: fallbackArticles, live: false };
  } catch {
    return { data: fallbackArticles, live: false };
  }
}

export async function fetchArticleBySlug(slug) {
  try {
    const json = await request(`/api/articles/${slug}`);
    return { data: json.data, live: true };
  } catch {
    const local = fallbackArticles.find((a) => a.slug === slug);
    return { data: local || null, live: false };
  }
}

export async function fetchApprovedReviews() {
  try {
    const json = await request('/api/reviews');
    return { data: Array.isArray(json.data) ? json.data : [], live: true };
  } catch {
    return { data: [], live: false };
  }
}

export async function submitEnquiry(payload) {
  return request('/api/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
    context: 'enquiry',
  });
}

export async function submitContact(payload) {
  return request('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
    context: 'enquiry',
  });
}

export async function submitReview(payload) {
  return request('/api/reviews', {
    method: 'POST',
    body: JSON.stringify(payload),
    context: 'enquiry',
  });
}

export async function loginAdmin(email, password) {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
    context: 'login',
  });
}

export async function fetchSiteConfig() {
  try {
    return await request('/api/config');
  } catch {
    return null;
  }
}

export function buildLocalWhatsAppLink(message) {
  const num = (import.meta.env.VITE_WHATSAPP_NUMBER || '917906681573').replace(/\D/g, '');
  if (!num) return null;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

// Admin API helpers
export function adminRequest(path, token, options = {}) {
  return request(path, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
}
