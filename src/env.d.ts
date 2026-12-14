/// <reference path="../.astro/types.d.ts" />

// Umami (chargé en `defer` depuis BaseLayout). Absent si un bloqueur l'a
// empêché de charger : toujours appeler `window.umami?.track(...)`.
interface Window {
  umami?: {
    track(event: string, data?: Record<string, string | number>): void;
  };
}
