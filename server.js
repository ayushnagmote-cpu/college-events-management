const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  const safePath = path.normalize(reqPath).replace(/^(\.\.[\/\\])+/, '');
  let filePath = path.join(PUBLIC_DIR, safePath);

  // If path doesn't have an extension, try adding .html
  if (!path.extname(filePath) && fs.existsSync(filePath + '.html')) {
    filePath += '.html';
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`
        <!DOCTYPE html>
        <html>
        <head><title>404 - Page Not Found | Campus Pulse</title><script src="https://cdn.tailwindcss.com"></script></head>
        <body class="bg-slate-900 text-white min-h-screen flex items-center justify-center p-4">
          <div class="text-center space-y-4">
            <h1 class="text-6xl font-bold text-indigo-500">404</h1>
            <p class="text-xl text-slate-300">Page Not Found: ${reqPath}</p>
            <a href="/" class="inline-block px-5 py-2.5 bg-indigo-600 rounded-xl font-bold hover:bg-indigo-500 text-white">Back to Campus Pulse Home</a>
          </div>
        </body>
        </html>
      `);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache',
      'Access-Control-Allow-Origin': '*'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log('================================================================');
  console.log('  COLLEGE EVENTS MANAGEMENT SYSTEM (CAMPUS PULSE) SERVER');
  console.log('================================================================');
  console.log(`  Local Website URL : http://localhost:${PORT}`);
  console.log(`  Student Portal    : http://localhost:${PORT}/student-portal.html`);
  console.log(`  Organizer Hub     : http://localhost:${PORT}/organizer.html`);
  console.log(`  Certificate Check : http://localhost:${PORT}/verify.html`);
  console.log(`  Academic Report   : http://localhost:${PORT}/report.html`);
  console.log('================================================================');
  console.log('  Press Ctrl+C to stop the server.');
  console.log('================================================================');
});
