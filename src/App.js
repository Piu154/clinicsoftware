import React, { useEffect } from "react";
import "./App.scss";
import "antd/dist/antd.css";

import AppointmentContextProvider from "./context/AppointmentBook/AppointmentBook";
import Navigation from "./route/route";
import { defaultLogOut, getUser } from "./services";
import { ErrorBoundary } from "react-error-boundary";
import ErrorFound from "./pages/notfound/ErrorFound";
import VoiceAssistant from "./VoiceAssistant";


function App() {
  const handleError = (error, errorInfo) => {};
  const token = localStorage.getItem("_t");

  useEffect(() => {
    const user = getUser();

    const checkExpTimeAndLogOut = () => {
      if (user?.exp) {
        const currentTime = Math.floor(Date.now() / 1000);
        if (currentTime >= user.exp) {
          defaultLogOut();
        }
      } else {
        defaultLogOut();
      }
    };

    checkExpTimeAndLogOut();
  }, [token]);

  return (
    <ErrorBoundary FallbackComponent={ErrorFound} onError={handleError}>
      <AppointmentContextProvider>
        {/* <AppointmentBook />   */}
        <Navigation />
      </AppointmentContextProvider>
      {/* Its own boundary so a widget error can't take down the site */}
      <ErrorBoundary fallback={null} onError={handleError}>
        <VoiceAssistant />
      </ErrorBoundary>
      {/* <BuggyComponent />   */}
    </ErrorBoundary>
  );
}

export default App;
