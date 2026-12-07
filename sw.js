// Necessário para o Android oferecer "Instalar aplicativo". Não guarda nenhum dado dos pedidos.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {}); // tudo vem sempre da internet
