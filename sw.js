const CACHE_VERSION = 'delivery-scanner-v2'; // Bump this if you make massive structural changes
const APP_SHELL = [
  './',
  './index.html',
  './offline.html',
  './manifest.json',
  './libs/jsqr.min.js',
  './libs/zxing.min.js',
  './assets/logo-192.png',
  './assets/logo-512.png'
];

// Install Event: Pre-cache all essential files
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_VERSION).then(cache => {
      console.log('[SW] Pre-caching App Shell');
      return cache.addAll(APP_SHELL);
    })
  );
});

// Activate Event: Clean up old cache versions
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_VERSION)
            .map(key => {
              console.log('[SW] Removing old cache', key);
              return caches.delete(key);
            })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Stale-While-Revalidate strategy
self.addEventListener('fetch', event => {
  // Ignore non-GET requests (like form submissions, though this app uses IndexedDB)
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      
      // The background network fetch to keep the app up to date silently
      const fetchPromise = fetch(event.request).then(networkResponse => {
        // Only cache valid responses from our own domain/app
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          caches.open(CACHE_VERSION).then(cache => {
            cache.put(event.request, networkResponse.clone());
          });
        }
        return networkResponse;
      }).catch(() => {
        // Network failed (offline), do nothing because we are serving from cache anyway
      });

      // 1. If we have it in cache, return it instantly (fast offline load)
      if (cachedResponse) {
        return cachedResponse;
      }
      
      // 2. If it's not in cache, wait for the network fetch
      return fetchPromise.catch(() => {
        // 3. If network fails and we don't have it, show the offline page for navigation
        if (event.request.mode === 'navigate') {
          return caches.match('./offline.html');
        }
      });
    })
  );
});


Get Outlook for Android
  	
 	Tristan Naicker
	Intern (Post Grad)

Stefanutti Stocks Coastal


E: 	Tristan.Naicker@stefstocks.com
 	 
T: 	+27 31 835 3300

 	 
M: 	+27 81 572 3236
	 	 


	Email Disclaimer

www.stefanuttistocks.com

 	 

 
	 



	

