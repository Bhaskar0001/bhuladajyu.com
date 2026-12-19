export function notFoundHandler(req, res) {
  res.status(404).json({ error: 'The requested page or service could not be found.' });
}

export function errorHandler(err, _req, res, _next) {
  // Malformed JSON request body
  if (err.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400)) {
    return res.status(400).json({
      error: 'We could not read the information sent. Please refresh the page and try again.',
    });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Please check your details and try again.',
      details: Object.values(err.errors).map((e) => e.message),
    });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'We could not find that item. Please refresh and try again.' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: 'An entry with those details already exists.' });
  }
  if (typeof err.message === 'string' && err.message.startsWith('CORS blocked')) {
    return res.status(403).json({ error: 'Access from this website address is not permitted yet.' });
  }
  console.error('[API Error]', err);
  return res.status(err.status || 500).json({
    error: 'Something went wrong on our side. Please try again in a moment.',
  });
}
