const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

function serveFile(filePath, res) {
  fs.readFile(filePath, (error, data) => {
	if (error) {
	  if (error.code === 'ENOENT') {
		res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
		res.end('404: Not Found');
		return;
	  }

	  res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
	  res.end('500: Internal Server Error');
	  return;
	}

	const ext = path.extname(filePath).toLowerCase();
	const contentType = MIME_TYPES[ext] || 'application/octet-stream';
	res.writeHead(200, { 'Content-Type': contentType });
	res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const safePath = path.normalize(req.url || '/').replace(/^\.+[\\/]/, '');
  const pathname = safePath === '/' ? '/index.html' : safePath;
  const filePath = path.join(ROOT, pathname);

  if (!filePath.startsWith(ROOT)) {
	res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
	res.end('403: Forbidden');
	return;
  }

  serveFile(filePath, res);
});

server.listen(PORT, () => {
  // Keep the startup log clear and copy-paste friendly.
  console.log(`Birthday card is running at http://localhost:${PORT}`);
});
