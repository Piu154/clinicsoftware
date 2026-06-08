import React from "react";

export const lazyWithTracking = (importFn, componentName, importPath) =>
  React.lazy(() =>
    importFn().catch((err) => {
      err.componentName = componentName;
      err.importPath = importPath;
      throw err;
    }),
  );
