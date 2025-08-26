const CACHE_NAME = 'inventory-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(syncData());
  }
});

async function syncData() {
  const db = await openDB();
  const tx = db.transaction(['pendingActions'], 'readonly');
  const store = tx.objectStore('pendingActions');
  const actions = await store.getAll();
  
  for (const action of actions) {
    try {
      // Process pending actions when online
      console.log('Syncing action:', action);
      // Remove from pending after successful sync
      const deleteTx = db.transaction(['pendingActions'], 'readwrite');
      await deleteTx.objectStore('pendingActions').delete(action.id);
    } catch (error) {
      console.error('Sync failed:', error);
    }
  }
}

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('InventoryDB', 1);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}