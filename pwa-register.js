// Registers NidanIQ's service worker so Chrome can offer the app experience.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" })
      .catch((error) => console.error("NidanIQ service worker registration failed:", error));
  });
}
