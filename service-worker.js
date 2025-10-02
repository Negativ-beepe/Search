const CACHE_NAME = 'text-search-v2'; // Сменил версию кэша для обязательного обновления
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  // Google Fonts (важно для дизайна)
  'https://fonts.googleapis.com/css2?family=Oswald:wght@700&display=swap',
  'https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400&display=swap',
  // Пути к иконкам - ПРОВЕРЬ что они все есть в папке icons!
  '/icons/icon-72x72.png',
  '/icons/icon-96x96.png',
  '/icons/icon-128x128.png',
  '/icons/icon-144x144.png',
  '/icons/icon-152x152.png',
  '/icons/icon-192x192.png',
  '/icons/icon-384x384.png',
  '/icons/icon-512x512.png'
];

// Установка: Кэширование всех основных файлов
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Открыт кэш');
        // Добавляем все URL в кэш
        return cache.addAll(urlsToCache);
      })
      .catch((error) => {
        console.error('Service Worker: Ошибка кэширования при установке', error);
      })
  );
});

// Активация: Удаление старых кэшей (v1)
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Service Worker: Удаляю старый кэш:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // Обеспечивает немедленную работу service worker'а
  return self.clients.claim();
});

// Запросы: Стратегия "Cache falling back to network" (Сначала кэш, потом сеть)
self.addEventListener('fetch', (event) => {
    // Для всех запросов сначала ищем в кэше, если нет - идем в сеть
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Если кэш есть - отдаем его
                if (response) {
                    return response;
                }
                // Иначе - идем в сеть
                return fetch(event.request);
            })
    );
});
 
