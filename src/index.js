import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.scss";

import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import store from "./store/store";
// import 'antd/dist/antd.min.css';
import "react-loading-skeleton/dist/skeleton.css";
import AppCentralisedDataStore from "./components/common/AppCentralisedDataStore";
import { serverUrl } from "./config";
const root = ReactDOM.createRoot(document.getElementById("root"));
let persistor = persistStore(store);

root.render(
  <Provider store={store}>
    <AppCentralisedDataStore>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </AppCentralisedDataStore>
  </Provider>
);
if (serverUrl === "production" && "serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/service-worker.js")
    .then((registration) => {
      console.log("Service Worker registered:", registration);

      registration.onupdatefound = () => {
        const newWorker = registration.installing;
        newWorker.onstatechange = () => {
          if (
            newWorker.state === "installed" &&
            navigator.serviceWorker.controller
          ) {
            // New content is available; refresh the page automatically:
            console.log("New content available, refreshing...");
            window.location.reload();
          }
        };
      };
    })
    .catch((error) => {
      console.error("Service Worker registration failed:", error);
    });
}

reportWebVitals();
