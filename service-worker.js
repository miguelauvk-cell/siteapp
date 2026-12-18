self.addEventListener("install", event => {
    event.waitUntill(
        caches.open("app-saudacao-cache)").then(cache => {
            return cache.addAll ([
                "index.html",
                "manifest.json",
                "icone192.png",
                "icon-512.png"

            ]);
        })
    );
});
self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then( response => response || fetch(event.request))
    );
});
