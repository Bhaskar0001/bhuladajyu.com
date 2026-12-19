import crypto from 'crypto';

export function stripHtml(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/<[^>]*>/g, '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
}

export function sanitizeObject(obj) {
  if (typeof obj === 'string') return stripHtml(obj);
  if (Array.isArray(obj)) return obj.map(sanitizeObject);
  if (obj && typeof obj === 'object') {
    const clean = {};
    for (const [key, val] of Object.entries(obj)) {
      // Prevent MongoDB operator injection ($gt, $where, prototype keys)
      if (key.startsWith('$') || key.includes('.') || key === '__proto__' || key === 'constructor') {
        continue;
      }
      clean[key] = sanitizeObject(val);
    }
    return clean;
  }
  return obj;
}

export function generateReferenceId(prefix = 'HK') {
  const year = new Date().getFullYear();
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${year}-${token}`;
}

export function buildWhatsAppUrl(message) {
  const raw = (process.env.WHATSAPP_NUMBER || '917906681573').replace(/\D/g, '');
  if (!raw) return null;
  return `https://wa.me/${raw}?text=${encodeURIComponent(message)}`;
}
