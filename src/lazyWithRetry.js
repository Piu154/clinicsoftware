import { lazy } from "react";

const lazyWithRetry = (componentImport) =>
  lazy(async () => {
    const hasRefreshed = JSON.parse(
      localStorage.getItem("page-has-been-force-refreshed") || "false"
    );

    try {
      const component = await componentImport();
      localStorage.setItem("page-has-been-force-refreshed", "false");
      return component;
    } catch (error) {
      if (!hasRefreshed) {
        localStorage.setItem("page-has-been-force-refreshed", "true");
        window.location.reload();
        return new Promise(() => {}); // Prevent further execution
      }

      throw error;
    }
  });

export default lazyWithRetry;
