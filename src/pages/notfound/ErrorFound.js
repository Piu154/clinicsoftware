
import React, { useEffect } from "react";
import { defaultLogOut } from "../../services";
import { Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { submitException } from "../../redux/exceptionFESlice/ErrorBoundarySlice";

import imgOne from "../../assets/img/oops.png";
import imgTow from "../../assets/img/404page.png";

// Build exception payload
const buildExceptionPayload = (error) => {
  if (error instanceof Error) {
    return {
      message: error.message,
      stack: error.stack,
      name: error.name,
      componentName: error.componentName || "N/A",
      importPath: error.importPath || "N/A",
    };
  }

  if (typeof error === "string") {
    return { message: error };
  }

  return {
    message: JSON.stringify(error),
  };
};

// Identify ChunkLoadError using keyword
const isChunkLoadingError = (error) => {
  if (!error) return false;

  let errorText = "";

  try {
    if (typeof error === "string") {
      errorText = error;
    } else {
      errorText = JSON.stringify(error);
    }
  } catch (e) {
    errorText = String(error);
  }

  // Check the complete error content for ChunkLoadError
  return errorText.toLowerCase().includes("chunkloaderror") ||
    String(error?.message || "").toLowerCase().includes("chunkloaderror") ||
    String(error?.stack || "").toLowerCase().includes("chunkloaderror") ||
    String(error?.name || "").toLowerCase().includes("chunkloaderror");
};

const ErrorFound = ({ error }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!error) return;

    // Skip API call if error contains ChunkLoadError
    if (isChunkLoadingError(error)) {
      console.warn(
        "ChunkLoadError detected. Exception API call skipped.",
        error
      );

      return;
    }

    const url = window.location.host;
    const currentPage = window.location.pathname;
    const userAgent = navigator.userAgent;
    const timestamp = new Date().toISOString();

    const stackLines =
      error instanceof Error && error.stack
        ? error.stack.split("\n")
        : [];

    const errorLocation =
      stackLines.length > 1
        ? stackLines[1].trim()
        : "N/A";

    const normalizedError = buildExceptionPayload(error);

    const exceptionObject = {
      ...normalizedError,
      page: currentPage,
      location: errorLocation,
      userAgent,
      time: timestamp,
      isChunkLoadError: false,
    };

    const exceptionParam = encodeURIComponent(
      JSON.stringify(exceptionObject)
    );

    const isLocalhost =
      url === "localhost:3000" ||
      url === "localhost" ||
      url.startsWith("127.0.0.1");

    // Send only genuine application exceptions
    if (!isLocalhost) {
      dispatch(submitException(exceptionParam));
    }
  }, [error, dispatch]);

  // Existing refresh functionality
  const resetErrorBoundary = () => {
    defaultLogOut();
    window.location.reload();
  };

  return (
    <div
      className="404-container"
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "auto",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          width: "600px",
          position: "relative",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "600px",
          margin: "auto",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "8%",
            left: "27%",
          }}
        >
          <img src={imgOne} alt="OOPS" width="150px" />
        </div>

        <img src={imgTow} alt="404" width="100%" />

        <h2
          style={{
            fontSize: "27px",
            fontWeight: "600",
            color: "#000000",
          }}
        >
          Something went wrong.
        </h2>

        <Button
          type="button"
          style={{ width: "300px" }}
          onClick={resetErrorBoundary}
          className="ne_btn ne_btn_primary"
        >
          Refresh
        </Button>
      </div>

      <div
        className="bottom-bubble"
        style={{
          position: "absolute",
          width: "300px",
          zIndex: -1,
          height: "300px",
          borderRadius: "50%",
          background: "linear-gradient(to right, #007DFE , #D6E6FF)",
          bottom: "-15%",
          right: "-5%",
        }}
      />

      <div
        className="top-bubble"
        style={{
          position: "absolute",
          zIndex: -1,
          width: "250px",
          height: "250px",
          borderRadius: "50%",
          background: "linear-gradient(to right, #007DFE , #D6E6FF)",
          top: "20%",
          left: "-4%",
        }}
      />
    </div>
  );
};

export default ErrorFound;
