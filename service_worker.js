/* Service Worker für Haushaltsbuch PWA & Android Web Share Target */
const CACHE_NAME = 'pixel-haushaltsbuch-cache-v1';
const SHARE_DB_NAME = 'pixel-haushaltsbuch-share-db';
const SHARE_STORE_NAME = 'shared-files';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

function storeSharedFileInDB(fileRecord) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(SHARE_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(SHARE_STORE_NAME)) {
        db.createObjectStore(SHARE_STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction(SHARE_STORE_NAME, 'readwrite');
      tx.objectStore(SHARE_STORE_NAME).add(fileRecord);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    };
    req.onerror = () => reject(req.error);
  });
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Android Web Share Target Empfänger (POST /share-target)
  if (event.request.method === 'POST' && url.pathname.endsWith('/share-target')) {
    event.respondWith((async () => {
      try {
        const formData = await event.request.formData();
        const files = formData.getAll('receipt_files');
        const sharedText = formData.get('text') || formData.get('title') || '';

        if (files && files.length > 0 && files[0] instanceof File) {
          const file = files[0];
          const buffer = await file.arrayBuffer();
          await storeSharedFileInDB({
            name: file.name || 'geteilter-bon',
            type: file.type || 'application/octet-stream',
            buffer: buffer,
            sharedText: sharedText,
            timestamp: Date.now()
          });
        } else if (sharedText) {
          await storeSharedFileInDB({
            name: 'geteilter-text.txt',
            type: 'text/plain',
            buffer: null,
            sharedText: sharedText,
            timestamp: Date.now()
          });
        }
      } catch (err) {
        console.error('Share Target Fehler im SW:', err);
      }
      return Response.redirect('./index.html?shared=1', 303);
    })());
    return;
  }

  // Offline-Cache Strategie für GET-Anfragen
  if (event.request.method === 'GET') {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        return cachedResponse || fetch(event.request).then((networkResponse) => {
          return caches.open(CACHE_NAME).then((cache) => {
            if (event.request.url.startsWith('http')) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          });
        }).catch(() => cachedResponse);
      })
    );
  }
});