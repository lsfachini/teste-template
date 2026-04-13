const port = Number(Bun.env.PORT) || 4000;

const mimeTypes: Record<string, string> = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.mjs': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
};

function getMimeType(path: string): string {
  const ext = path.substring(path.lastIndexOf('.'));
  return mimeTypes[ext] || 'application/octet-stream';
}

const server = Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname === '/' ? '/index.html' : url.pathname;

    const filePath = `./dist/public${path}`;
    const file = Bun.file(filePath);

    if (await file.exists()) {
      return new Response(file, {
        headers: {
          'Content-Type': getMimeType(path),
        },
      });
    }

    // SPA fallback - retorna index.html para rotas não encontradas
    return new Response(Bun.file('./dist/public/index.html'), {
      headers: {
        'Content-Type': 'text/html',
      },
    });
  },
});

// biome-ignore lint/suspicious/noConsole: <Console log server running>
console.log(`Server running at http://localhost:${server.port}`);
// biome-ignore lint/suspicious/noConsole: <Console log environment>
console.log(`Environment: ${Bun.env.ENV || 'dev'}`);
