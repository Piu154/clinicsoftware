import React from "react";
import ReactDOM from "react-dom/client";
import store from "../store/store";
import { submitException } from "../redux/exceptionFESlice/ErrorBoundarySlice";
import ErrorFound from "../pages/notfound/ErrorFound";

let isErrorAlreadyHandled = false;

function handleGlobalError(error) {
  if (isErrorAlreadyHandled) return;
  isErrorAlreadyHandled = true;

function normalizeError(error) {
  if (error instanceof Error) return error;

  if (typeof error === "object" && error !== null) {
    const message =
      error.message ||
      error.error ||
      error.reason ||
      JSON.stringify(error);
    return new Error(message);
  }

  return new Error(String(error));
}
const err = normalizeError(error);

  // ---- Build exception payload ----
const payload = {
  message: err.message,
  stack: err.stack || "N/A",
  page: window.location.pathname,
  userAgent: navigator.userAgent,
  time: new Date().toISOString(),
};


  // ---- Send to backend ----
  store.dispatch(submitException(payload));

  // ---- Show error UI ----
  const rootElement = document.getElementById("root");
  if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<ErrorFound error={err} />);
  }
}

export const setupGlobalErrorHandlers = () => {
  window.addEventListener("error", (event) => {
    let error = event.error;

    if (
      event.message?.includes("Unexpected token '<'") ||
      event.message?.includes("Unexpected token <")
    ) {
      error = new Error(
        "Deployment Error: JavaScript file returned HTML (possible missing or corrupted bundle)",
      );
    }

    handleGlobalError(
      error ||
        new Error(
          `Resource error: ${event.message} (${event.filename}:${event.lineno})`,
        ),
    );
  });

  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason;
    const message =
      reason?.message || reason || "Unhandled Promise Rejection occurred";

    if (
      String(message).includes("Loading chunk") ||
      String(message).includes("ChunkLoadError") ||
      String(message).includes("Failed to fetch dynamically imported module")
    ) {
      handleGlobalError(
        new Error(
          "Deployment Error: Frontend bundle or chunk missing (possible incomplete FileZilla upload)",
        ),
      );
    } else {
      handleGlobalError(
        reason instanceof Error ? reason : new Error(String(reason)),
      );
    }
  });
};
