/* Clean-up file for the website's main folder. The Zippi app's own offline file lives in try/sw.js.
   If a browser ever picked up the app's offline file at the main address, this one replaces it,
   switches itself off and reloads the page, so the real home page shows again. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  await self.registration.unregister();
  const tabs = await self.clients.matchAll({ type: "window" });
  tabs.forEach((t) => t.navigate(t.url));
})()));
