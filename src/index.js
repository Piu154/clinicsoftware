import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.scss";

// import App from "./App";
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
import { checkAndUpdateBuildVersion } from "./utils/checkBuildVersion";
const APP_VERSION = "2025-06-05-v8";
const App = lazy(() => import("./App"));
setTimeout(() => {
 
  checkAndUpdateBuildVersion("app_build_version", "2025-08-05-v11", [
    "isLogin",
    "lastRoute",
  ]);
}, 1000);

const root = ReactDOM.createRoot(document.getElementById("root"));
let persistor = persistStore(store);
setupGlobalErrorHandlers();
root.render(
  <Provider store={store}>
    <AppCentralisedDataStore>
      <PersistGate loading={<Loader />} persistor={persistor}>
        <Suspense fallback={<Loader />}>
          <App />
        </Suspense>
      </PersistGate>
    </AppCentralisedDataStore>
  </Provider>
);

reportWebVitals();
