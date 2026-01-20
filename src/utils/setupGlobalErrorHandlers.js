export const setupGlobalErrorHandlers = () => {
  window.addEventListener("error", (event) => {
    console.log("Global Error:", event.error || event.message || event);
  });

  // Handle unhandled Promise rejections
  window.addEventListener("unhandledrejection", (event) => {
    console.log("Unhandled Rejection:", event.reason);
  });
};
