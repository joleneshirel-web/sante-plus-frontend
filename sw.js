self.addEventListener("fetch", event => {
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).catch(() => new Response(
      "<meta charset=utf-8><h2>Pas de connexion Internet</h2>",
      { headers: { "Content-Type": "text/html" } })));
  }
});
