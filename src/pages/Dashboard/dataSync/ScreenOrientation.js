import { useState, useEffect } from "react";

// Utility: Check if device is mobile
const isMobile = () => {
  return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
};

// Utility: Get current orientation
const getOrientation = () => {
  if (window.screen.orientation) {
    return window.screen.orientation.type;
  } else {
    return window.innerWidth > window.innerHeight ? "landscape" : "portrait";
  }
};

// Utility: Request full screen mode (only used on mobile)
const requestFullscreen = () => {
  const elem = document.documentElement;
  if (elem.requestFullscreen) return elem.requestFullscreen();
  if (elem.webkitRequestFullscreen) return elem.webkitRequestFullscreen();
  if (elem.mozRequestFullScreen) return elem.mozRequestFullScreen();
  if (elem.msRequestFullscreen) return elem.msRequestFullscreen();
};

// Utility: Lock the screen orientation
const lockOrientation = async (orientation = "landscape") => {
  try {
    if (isMobile()) {
      await requestFullscreen(); // only request fullscreen on mobile
    }

    if (screen.orientation && screen.orientation.lock) {
      await screen.orientation.lock(orientation);
      console.log(`Orientation locked to ${orientation}`);
    } else {
      console.warn("Orientation locking not supported.");
    }
  } catch (err) {
    console.warn("Orientation lock failed:", err);
  }
};

// Hook: Use orientation lock
const useOrientationLock = (orientation = "landscape") => {
  const [currentOrientation, setCurrentOrientation] = useState(
    getOrientation()
  );

  useEffect(() => {
    const handleOrientationChange = () => {
      setCurrentOrientation(getOrientation());
    };

    const handler = () => {
      lockOrientation(orientation);
      window.removeEventListener("click", handler);
      window.removeEventListener("touchstart", handler);
    };

    // Detect orientation change
    if (window.screen.orientation) {
      window.screen.orientation.addEventListener(
        "change",
        handleOrientationChange
      );
    } else {
      window.addEventListener("resize", handleOrientationChange);
    }

    // Trigger only on mobile
    if (isMobile()) {
      window.addEventListener("click", handler);
      window.addEventListener("touchstart", handler);
    }

    return () => {
      if (window.screen.orientation) {
        window.screen.orientation.removeEventListener(
          "change",
          handleOrientationChange
        );
      } else {
        window.removeEventListener("resize", handleOrientationChange);
      }

      if (isMobile()) {
        window.removeEventListener("click", handler);
        window.removeEventListener("touchstart", handler);
      }
    };
  }, [orientation]);

  return currentOrientation;
};

export default useOrientationLock;
