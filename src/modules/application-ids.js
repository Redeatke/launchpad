export function generateAppId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return 'app_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
}

// Every application gets a stable id. Edit, delete and the inline status
// dropdowns used to use the row's position in the *filtered* list to index
// into the full list, so with any search or filter active they acted on the
// wrong application. Rows saved before ids existed (seed data, old CSV
// imports) get one assigned on first load.
export function ensureAppIds(apps) {
  const seen = new Set();
  let changed = false;
  apps.forEach(app => {
    if (!app.id || seen.has(app.id)) {
      app.id = generateAppId();
      changed = true;
    }
    seen.add(app.id);
  });
  return changed;
}

export function findAppIndex(apps, id) {
  return apps.findIndex(a => a.id === id);
}
