const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const pages = new Set([
  '/index.html', '/privacy-policy.html', '/terms-of-service.html',
  '/sitemap.html', '/thank-you.html', '/email-signature.html',
  '/styles.css', '/ui.css', '/fonts.css', '/script.js', '/email-signature.js',
  '/robots.txt', '/sitemap.xml', '/favicon.ico'
]);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/vnd.microsoft.icon',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

// Mirror the site's single global Netlify rule for local browser checks.
const headers = Object.fromEntries(
  require('node:fs').readFileSync(path.join(__dirname, '_headers'), 'utf8')
    .split(/\r?\n/).filter(line => /^  [\w-]+: /.test(line))
    .map(line => [line.slice(2, line.indexOf(':')), line.slice(line.indexOf(':') + 2)])
);

function createServer() {
  return http.createServer(async (req, res) => {
    for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
    res.setHeader('Content-Type', types['.txt']);
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      return res.end('Form submissions require the deployed Netlify site.');
    }

    let pathname;
    try {
      pathname = decodeURIComponent(req.url.split('?')[0]);
    } catch {
      res.writeHead(400);
      return res.end('Invalid URL');
    }
    if (pathname === '/') pathname = '/index.html';
    const isAsset = /^\/assets\/(?:[\w-]+\/)*[\w-][\w.-]*\.(?:png|svg|ico|webp|avif|jpe?g|ttf|woff2?)$/i.test(pathname);
    if (!pages.has(pathname) && !isAsset) {
      res.writeHead(404);
      return res.end('Not found');
    }

    const file = path.join(__dirname, pathname);
    try {
      // Reject symlinks even when they have a public file extension.
      if (await fs.realpath(file) === file) {
        const data = await fs.readFile(file);
        res.writeHead(200, {
          'Content-Type': types[path.extname(file).toLowerCase()],
          'Content-Length': data.length
        });
        return res.end(req.method === 'HEAD' ? undefined : data);
      }
    } catch {
      // Missing or unreadable files share the same public response.
    }
    res.writeHead(404);
    res.end('Not found');
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  createServer().listen(port, '0.0.0.0', () => console.log('Site running on port ' + port));
}

module.exports = { createServer };
