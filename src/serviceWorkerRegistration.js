export function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("/service-worker.js")
        .then((registration) => {
          console.log("✅ Service Worker registered:", registration);

          registration.onupdatefound = () => {
            const installingWorker = registration.installing;
            installingWorker.onstatechange = () => {
              if (installingWorker.state === "installed") {
                if (navigator.serviceWorker.controller) {
                  // New content is available
                  console.log(
                    "🆕 New content available. Prompt user or reload."
                  );
                  if (
                    window.confirm("A new version is available. Reload now?")
                  ) {
                    window.location.reload();
                  }
                } else {
                  console.log("🆗 Content is cached for offline use.");
                }
              }
            };
          };
        })
        .catch((error) => {
          console.error("❌ Service Worker registration failed:", error);
        });
    });
  }
}
