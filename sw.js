const CACHE_NAME = 'brimo-reader-v10';
const SHARE_DB_NAME = 'brimo-share-db';
const SHARE_STORE_NAME = 'files';

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.jpg',
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.3.2/papaparse.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js',
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function openShareDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(SHARE_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(SHARE_STORE_NAME)) {
        db.createObjectStore(SHARE_STORE_NAME, { autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveSharedFilesToDB(fileEntries) {
  const db = await openShareDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SHARE_STORE_NAME, 'readwrite');
    const store = tx.objectStore(SHARE_STORE_NAME);
    store.clear();
    for (const entry of fileEntries) {
      store.add(entry);
    }
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Tangkap file CSV yang dikirim via menu "Bagikan" (Web Share Target) di Android
  if (request.method === 'POST' && url.pathname.endsWith('/share-target')) {
    event.respondWith((async () => {
      try {
        const formData = await request.formData();
        const sharedFiles = formData.getAll('csvFiles').filter((f) => f && typeof f.arrayBuffer === 'function');

        const serializedFiles = [];
        for (const file of sharedFiles) {
          const buffer = await file.arrayBuffer();
          serializedFiles.push({
            name: file.name || 'mutasi_brimo.csv',
            type: file.type || 'text/csv',
            lastModified: file.lastModified || Date.now(),
            buffer
          });
        }

        if (serializedFiles.length > 0) {
          await saveSharedFilesToDB(serializedFiles);
        }

        const redirectUrl = new URL('./index.html?shared=1', self.registration.scope).href;
        return Response.redirect(redirectUrl, 303);
      } catch (err) {
        const redirectUrl = new URL('./index.html?share_error=1', self.registration.scope).href;
        return Response.redirect(redirectUrl, 303);
      }
    })());
    return;
  }

  // Untuk navigasi/dokumen GET: utamakan jaringan agar pembaruan GitHub Pages langsung aktif
  if (request.method !== 'GET') return;

  if (request.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/manifest.json')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((response) => response || fetch(request))
  );
});
