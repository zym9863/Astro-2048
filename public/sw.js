/**
 * Service Worker for Astro 2048 PWA
 * 提供离线缓存功能
 */

const CACHE_NAME = 'astro-2048-v1';
const STATIC_CACHE_URLS = [
  '/',
  '/manifest.json',
  '/favicon.svg',
  '/favicon.ico',
  // 添加其他需要缓存的资源
];

// 安装事件 - 预缓存静态资源
self.addEventListener('install', (event) => {
  console.log('[SW] Install event');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Pre-caching static resources');
        return cache.addAll(STATIC_CACHE_URLS);
      })
      .then(() => {
        // 强制新的Service Worker立即激活
        return self.skipWaiting();
      })
  );
});

// 激活事件 - 清理旧缓存
self.addEventListener('activate', (event) => {
  console.log('[SW] Activate event');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              console.log('[SW] Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        // 确保新的Service Worker立即控制所有页面
        return self.clients.claim();
      })
  );
});

// 拦截网络请求
self.addEventListener('fetch', (event) => {
  // 只处理GET请求
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // 如果缓存中有，直接返回
        if (response) {
          console.log('[SW] Serving from cache:', event.request.url);
          return response;
        }

        // 否则从网络获取
        console.log('[SW] Fetching from network:', event.request.url);
        return fetch(event.request)
          .then((response) => {
            // 检查响应是否有效
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // 克隆响应，因为响应流只能被消费一次
            const responseToCache = response.clone();

            // 将新的响应添加到缓存
            caches.open(CACHE_NAME)
              .then((cache) => {
                // 只缓存同源请求
                if (event.request.url.startsWith(self.location.origin)) {
                  cache.put(event.request, responseToCache);
                }
              });

            return response;
          })
          .catch(() => {
            // 网络失败时的后备方案
            console.log('[SW] Network failed for:', event.request.url);
            
            // 如果是导航请求，返回缓存的首页
            if (event.request.mode === 'navigate') {
              return caches.match('/');
            }
            
            return new Response('离线状态下无法加载此资源', {
              status: 503,
              statusText: 'Service Unavailable'
            });
          });
      })
  );
});

// 监听消息事件（用于强制更新缓存等）
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'CACHE_UPDATE') {
    // 更新缓存
    event.waitUntil(
      caches.open(CACHE_NAME)
        .then((cache) => {
          return cache.addAll(STATIC_CACHE_URLS);
        })
    );
  }
});