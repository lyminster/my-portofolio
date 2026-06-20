import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const port = Number.parseInt(process.env.PORT ?? '8080', 10);
const host = process.env.HOST ?? '0.0.0.0';
const publicDirectory = resolve('dist/rommy-portfolio/browser');
const indexFile = join(publicDirectory, 'index.html');

const mimeTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.jpeg', 'image/jpeg'],
  ['.jpg', 'image/jpeg'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.pdf', 'application/pdf'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml; charset=utf-8'],
  ['.webp', 'image/webp'],
  ['.woff', 'font/woff'],
  ['.woff2', 'font/woff2']
]);

function sendFile(response, filePath, method) {
  const extension = extname(filePath).toLowerCase();
  const isHashedAsset = /-[A-Z0-9]{8,}\./i.test(filePath);

  response.writeHead(200, {
    'Content-Type': mimeTypes.get(extension) ?? 'application/octet-stream',
    'Cache-Control': isHashedAsset ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate',
    'X-Content-Type-Options': 'nosniff'
  });

  if (method === 'HEAD') {
    response.end();
    return;
  }

  createReadStream(filePath).pipe(response);
}

if (!existsSync(indexFile)) {
  console.error('Production build not found. Run "pnpm run build" before starting the server.');
  process.exit(1);
}

createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end('Method Not Allowed');
    return;
  }

  const pathname = decodeURIComponent(new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`).pathname);
  const safePath = normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '').replace(/^[/\\]+/, '');
  const requestedPath = resolve(publicDirectory, safePath);
  const insidePublicDirectory = requestedPath === publicDirectory || requestedPath.startsWith(`${publicDirectory}\\`) || requestedPath.startsWith(`${publicDirectory}/`);

  if (insidePublicDirectory && existsSync(requestedPath) && statSync(requestedPath).isFile()) {
    sendFile(response, requestedPath, request.method);
    return;
  }

  sendFile(response, indexFile, request.method);
}).listen(port, host, () => {
  console.log(`Rommy portfolio is running on http://${host}:${port}`);
});
