// Shows phone notifications sent by Shack OS, and opens the right page when one is tapped.
// ICONS: the public app sets its own folder first (push-biz.js).
const ICONS = self.registration.scope + (self.APP_ICONS || "icons/");
self.addEventListener("push", event => {
  let msg = { title: "Shack OS", body: "" };
  try { msg = { ...msg, ...event.data.json() }; } catch { if (event.data) msg.body = event.data.text(); }
  event.waitUntil(self.registration.showNotification(msg.title, {
    body: msg.body, tag: msg.tag, icon: ICONS + "ribbon-192.png", badge: ICONS + "ribbon-badge.png", data: { url: msg.url || "/#today" },
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  // Links like "/#today" are relative to wherever the app lives (it may sit in a sub-folder).
  const url = new URL((event.notification.data?.url || "/#today").replace(/^\//, ""), self.registration.scope).href;
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) if ("focus" in c) { c.navigate(url); return c.focus(); }
    return clients.openWindow(url);
  }));
});
