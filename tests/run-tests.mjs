import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const mod = await server.ssrLoadModule('/tests/core.test.ts');
  await mod.runCoreTests();
} finally {
  await server.close();
}
