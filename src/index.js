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
import { setupGlobalErrorHandlers } from "./utils/setupGlobalErrorHandlers";
import { Loader } from "../src/UI/Loader/Loader";

const root = ReactDOM.createRoot(document.getElementById("root"));
let persistor = persistStore(store);
setupGlobalErrorHandlers();
root.render(
  <Provider store={store}>
    <AppCentralisedDataStore>
      <PersistGate loading={<Loader />} persistor={persistor}>
        <App />
      </PersistGate>
    </AppCentralisedDataStore>
  </Provider>
);

reportWebVitals();
