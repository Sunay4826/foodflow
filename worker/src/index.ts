import { Hono } from 'hono';

type Bindings = {
  BACKEND_URL: string;
};

const app = new Hono<{ Bindings: Bindings }>();

app.get('/health', (c) => c.json({ status: 'edge-ok' }));

app.all('/api/*', async (c) => {
  const path = c.req.path.replace(/^\/api/, '/api');
  const target = `${c.env.BACKEND_URL}${path}`;
  const request = new Request(target, {
    method: c.req.method,
    headers: c.req.raw.headers,
    body: ['GET', 'HEAD'].includes(c.req.method) ? undefined : await c.req.raw.arrayBuffer()
  });

  const response = await fetch(request);
  return new Response(response.body, response);
});

export default app;
