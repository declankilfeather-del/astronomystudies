const { createProxyMiddleware } = require('http-proxy-middleware');
const express = require('express');
const app = express();

app.use('/proxy/:hostname', (req, res, next) => {
  const targetHost = req.params.hostname;
  
  const proxy = createProxyMiddleware({
    target: `https://${targetHost}`,
    changeOrigin: true,
    pathRewrite: (path) => path.replace(`/proxy/${targetHost}`, ''),
    onProxyRes: (proxyRes) => {
      delete proxyRes.headers['x-frame-options'];
      delete proxyRes.headers['content-security-policy'];
    },
    onError: (err, req, res) => {
      res.status(500).send('BlackCosmos Proxy Error: Could not reach ' + targetHost);
    }
  });

  return proxy(req, res, next);
});

module.exports = app;
