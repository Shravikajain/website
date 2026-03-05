// Place this file at: src/setupProxy.js
// Run: npm install http-proxy-middleware
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/products',
    createProxyMiddleware({
      target: 'http://localhost:8000',
      changeOrigin: true,
      onProxyRes: (proxyRes, req, res) => {
        console.log(`[Proxy] ${req.method} ${req.path} => ${proxyRes.statusCode}`);
      },
      onError: (err, req, res) => {
        console.error(`[Proxy Error] ${req.path}:`, err.message);
        res.status(503).json({ error: 'Backend unavailable', details: err.message });
      }
    })
  );
  app.use(
    '/images',
    createProxyMiddleware({
      target: 'http://localhost:8000',
      changeOrigin: true,
    })
  );
};
