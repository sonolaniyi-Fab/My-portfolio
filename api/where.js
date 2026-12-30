// Tells the page which country the visitor is in (Vercel works it out from the connection). Nothing is stored.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.status(200).send(String(req.headers['x-vercel-ip-country'] || ''));
};
