import React, { Suspense, useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import { useSelector } from "react-redux";
import ProtectedRoute from "./ProtectedRoute";
import { Loader } from "../UI/Loader/Loader";
import OtpVerification from "../components/Auth/OtpVerification";
import lazyWithRetry from "../lazyWithRetry";
const PrivacyPolicy = lazyWithRetry(() =>
  import(/* webpackPrefetch: true */ "../components/Footer/PrivacyPolicy")
);
const TermsOfUse = lazyWithRetry(() =>
  import("../components/Footer/TermsOfUse")
);

const MapLocation = lazyWithRetry(() =>
  import(/* webpackPrefetch: true */ "../pages/MapLocation/MapLocation")
);
const NotFound = lazyWithRetry(() => import("../redux"));
const AppointmentBook = lazyWithRetry(() =>
  import(/* webpackPrefetch: true */ "../pages/AppointmentBook/AppointmentBook")
);

const Dashboard = lazyWithRetry(() =>
  import(/* webpackPrefetch: true */ "../pages/Dashboard")
);
const Login = lazyWithRetry(() =>
  import(/* webpackPrefetch: true */ "../components/Auth/Login")
);
const Logout = lazyWithRetry(() =>
  import(/* webpackPrefetch: true */ "../components/Auth/Logout")
);
function Navigation() {
  const { isLogin } = useSelector((state) => state.OtpSlices);

  return (
    <>
      <ToastContainer
        position="bottom-right"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <Router>
        <Routes>
          <Route
            exact
            path="/"
            element={
              <Suspense
                fallback={
                  <div>
                    <Loader />
                  </div>
                }
              >
                <MapLocation />
              </Suspense>
            }
          />
          <Route
            path="/:slug"
            element={
              <Suspense
                fallback={
                  <div>
                    {" "}
                    <Loader />
                  </div>
                }
              >
                <AppointmentBook />
              </Suspense>
            }
          />
          <Route
            path="Login"
            element={
              <Suspense
                fallback={
                  <div>
                    {" "}
                    <Loader />
                  </div>
                }
              >
                <Login />
              </Suspense>
            }
          />
          <Route
            path="VerifyOTP"
            element={
              <Suspense
                fallback={
                  <div>
                    {" "}
                    <Loader />
                  </div>
                }
              >
                <OtpVerification />
              </Suspense>
            }
          />
          <Route
            path="Logout"
            element={
              <Suspense
                fallback={
                  <div>
                    {" "}
                    <Loader />
                  </div>
                }
              >
                <Logout />
              </Suspense>
            }
          />
          <Route
            exact
            path="/dashboard/*"
            element={
              <ProtectedRoute isLogin={isLogin}>
                <Suspense
                  fallback={
                    <div>
                      {" "}
                      <Loader />
                    </div>
                  }
                >
                  <Dashboard />
                </Suspense>
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard/*" element={<NotFound />} />
            {/* <Route path="/*" element={<Login />} /> */}
          </Route>
          <Route
            path="privacy-policy"
            element={
              <Suspense fallback={<Loader />}>
                <PrivacyPolicy />
              </Suspense>
            }
          />
          <Route
            path="terms-of-use"
            element={
              <Suspense fallback={<Loader />}>
                <TermsOfUse />
              </Suspense>
            }
          />
          <Route path="404" element={<NotFound />} />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
        {/* </Suspense> */}
      </Router>
    </>
  );
}

export default Navigation;
