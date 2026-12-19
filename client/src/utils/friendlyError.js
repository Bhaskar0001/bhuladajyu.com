/**
 * Converts technical network, JSON, HTTP, and server errors into calm,
 * plain-English messages suitable for guests and admins.
 */

const TECHNICAL_PATTERNS = [
  /unexpected end of json/i,
  /unexpected token/i,
  /json\.parse/i,
  /is not valid json/i,
  /failed to parse/i,
  /cannot read propert/i,
  /undefined is not/i,
  /internal server error/i,
  /syntaxerror/i,
  /typeerror/i,
  /econnrefused/i,
  /enotfound/i,
  /cors/i,
];

function isTechnical(msg = '') {
  return TECHNICAL_PATTERNS.some((re) => re.test(String(msg)));
}

export function getFriendlyErrorMessage(err, context = 'general') {
  const status = err?.status;
  const raw = String(err?.message || '').trim();

  if (err?.name === 'AbortError' || /abort|timed? out/i.test(raw)) {
    return 'The server is taking a moment to respond (it may be waking up). Please wait a few seconds and try again.';
  }

  if (
    /failed to fetch|networkerror|load failed|network request failed/i.test(raw) ||
    err?.code === 'NETWORK_ERROR'
  ) {
    return context === 'enquiry'
      ? 'We could not reach our server right now. Please check your internet connection or message us directly on WhatsApp below.'
      : 'We could not reach our server right now. Please check that the server is running and try again.';
  }

  if (status === 400) {
    if (raw && !isTechnical(raw) && !/^request failed/i.test(raw)) return raw;
    return context === 'login'
      ? 'Please enter a valid email address and password.'
      : 'Some details look incomplete or invalid. Please check your entries and try again.';
  }

  if (status === 401) {
    if (context === 'login') {
      return 'Incorrect email or password. Please check your login details and try again.';
    }
    return 'Your session has expired. Please sign in again to continue.';
  }

  if (status === 403) {
    return 'You do not have permission to perform this action.';
  }

  if (status === 404) {
    return context === 'login'
      ? 'Login service could not be reached. Please confirm the backend API URL is configured properly.'
      : 'We could not find the requested item. It may have been moved or removed.';
  }

  if (status === 409) {
    return 'An entry with those details already exists. Please try a different name or identifier.';
  }

  if (status === 429) {
    return 'Too many attempts in a short time. Please wait a minute and try again.';
  }

  if (status >= 500 && status <= 599) {
    return 'Our server ran into a temporary issue. Please wait a few seconds and try again.';
  }

  if (isTechnical(raw)) {
    return context === 'enquiry'
      ? 'Something went wrong while sending your enquiry. Please try again or reach us on WhatsApp below.'
      : 'We received an incomplete response from the server. Please make sure the backend is running and try again.';
  }

  if (raw && !/^request failed/i.test(raw)) {
    return raw;
  }

  return context === 'login'
    ? 'Could not sign you in right now. Please check your details and try again.'
    : 'Something went wrong. Please try again in a moment.';
}
