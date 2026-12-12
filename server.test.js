const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { createServer } = require('./server');

const server = createServer();
before(() => new Promise(resolve => server.listen(0, '127.0.0.1', resolve)));
after(() => server.close());

// Use raw request paths so the client doesn't normalize dot segments.
function request(path, method = 'GET') {
  return new Promise((resolve, reject) => {
    http.request({ host: '127.0.0.1', port: server.address().port, path, method }, res => {
      let bytes = 0;
      res.on('data', chunk => { bytes += chunk.length; });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, bytes }));
    }).on('error', reject).end();
  });
}

test('homepage and assets serve expected headers', async () => {
  const { status, headers, bytes } = await request('/');
  assert.equal(status, 200);
  assert.ok(bytes > 0);
  assert.equal(headers['x-content-type-options'], 'nosniff');
  assert.equal(headers['x-frame-options'], 'DENY');
  assert.equal(headers['referrer-policy'], 'strict-origin-when-cross-origin');
  assert.match(headers['permissions-policy'], /camera=\(\)/);
  assert.match(headers['content-security-policy-report-only'], /form-action 'self'/);
  const image = await request('/assets/logo-concept-a-primary.png?v=1', 'HEAD');
  assert.equal(image.status, 200);
  assert.equal(image.headers['content-type'], 'image/png');
  assert.ok(Number(image.headers['content-length']) > 0);
  assert.equal(image.bytes, 0);
});

test('only public paths are served', async () => {
  for (const path of ['/.git/config', '/server.js', '/server.test.js', '/package.json',
    '/design/private.png', '/_headers', '/assets/.hidden.png', '/assets/../index.html',
    '/assets/%2E%2E%2Findex.html', '/assets/%5c..%5cindex.html', '/assets/file%00.png']) {
    assert.equal((await request(path)).status, 404, path);
  }
});

test('bad escapes do not crash later requests', async () => {
  assert.equal((await request('/%xx')).status, 400);
  assert.equal((await request('/thank-you.html')).status, 200);
});

test('local preview never accepts inquiries', async () => {
  const response = await request('/', 'POST');
  assert.equal(response.status, 405);
  assert.equal(response.headers.allow, 'GET, HEAD');
});
