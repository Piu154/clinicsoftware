// src/utils/setupGlobalErrorHandlers.js
export const setupGlobalErrorHandlers = () => {
  window.addEventListener("error", (e) => {
    console.log("Global Error:", e.error || e.message || e);
  });

  window.addEventListener("unhandledrejection", (e) => {
    console.log("Unhandled Rejection:", e.reason);
  });
};
