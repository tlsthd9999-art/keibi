// 안드로이드 크롬이 "앱 설치"를 띄우게 하는 최소 서비스 워커.
// 아무것도 저장(캐시)하지 않으니, 웹앱을 고쳐도 옛 화면이 남지 않아요.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
