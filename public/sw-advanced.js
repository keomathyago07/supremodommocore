// Recuperação de versões antigas: remover somente os caches dos workers do app.
function isAppCache(name) {
  const workbox = /(^|-)precache-v\d+-|(^|-)runtime-|(^|-)googleAnalytics-/.test(name) && name.endsWith(self.registration.scope);
  return workbox || /^dommo-v\d+-(static|dynamic|api)$/.test(name) || ['supabase-api', 'resultados-api', 'images'].includes(name);
}
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil((async () => {
  try {
    const names = await caches.keys();
    await Promise.allSettled(names.filter(isAppCache).map(name => caches.delete(name)));
    await self.clients.claim();
    const clients = await self.clients.matchAll({type: 'window'});
    await Promise.allSettled(clients.map(client => client.navigate(client.url)));
  } finally {
    await self.registration.unregister();
  }
})()));
