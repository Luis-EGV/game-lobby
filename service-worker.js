
const CACHE_NAME = "game-lobby-v14-online-flow";

const ARQUIVOS = [
  "./",
  "./index.html",
  "./modes.js",
  "./dicionario.html",
  "./dicionario-local.html",
  "./dicionario-online.html",
  "./dictionary-bank.js",
  "./dictionary-engine.js",
  "./dictionary-ui.js",
  "./dictionary-local.js",
  "./dictionary-online.js",

  "./online.js",
  "./online-layout.js",
  "./online-banks.js",
  "./firebase-config.js",
  "./cores-local.html",
  "./topicos-local.html",
  "./cores-online.html",
  "./topicos-online.html",
  "./codenames-online.html",
  "./style.css",
  "./jogo.js",
  "./cores.html",
  "./topicos.html",
  "./topicos.js",
  "./codenames.html",
  "./codenames.js",
  "./lobby.css",
  "./manifest.json",
  "./icone-192.png",
  "./icone-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", evento => {
  evento.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ARQUIVOS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", evento => {
  evento.waitUntil(
    (async () => {
      const nomes = await caches.keys();

      await Promise.all(
        nomes
          .filter(nome => nome.startsWith("game-lobby-") && nome !== CACHE_NAME)
          .map(nome => caches.delete(nome))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", evento => {
  if (evento.request.method !== "GET") return;

  const url = new URL(evento.request.url);

  if (url.origin !== self.location.origin) return;

  evento.respondWith(
    fetch(evento.request).then(resposta => {
      if (resposta.ok) { const copia = resposta.clone(); caches.open(CACHE_NAME).then(cache => cache.put(evento.request, copia)).catch(() => {}); }
      return resposta;
    }).catch(() => caches.match(evento.request).then(arquivo => arquivo || Response.error()))
  );
});
