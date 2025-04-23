import { useEffect } from "react";

const requestFullscreen = () => {
  const elem = document.documentElement;
  if (elem.requestFullscreen) return elem.requestFullscreen();
  if (elem.webkitRequestFullscreen) return elem.webkitRequestFullscreen();
  if (elem.mozRequestFullScreen) return elem.mozRequestFullScreen();
  if (elem.msRequestFullscreen) return elem.msRequestFullscreen();
};

const lockOrientation = async (orientation = "landscape") => {
  try {
    await requestFullscreen();
    await screen.orientation.lock(orientation);
    console.log(`Orientation locked to ${orientation}`);
  } catch (err) {
    console.warn("Orientation lock failed or not supported:", err);
  }
};

const useOrientationLock = (orientation = "landscape") => {
  useEffect(() => {
    const handler = async () => {
      try {
        if (screen.orientation && screen.orientation.lock) {
          await screen.orientation.lock(orientation);
          console.log(`Orientation locked to ${orientation}`);
        } else {
          console.warn("Screen orientation locking not supported.");
        }
      } catch (err) {
        console.warn("Orientation lock failed:", err);
      }

      window.removeEventListener("click", handler);
      window.removeEventListener("touchstart", handler);
    };

    if (window.innerWidth <= 768) {
      window.addEventListener("click", handler);
      window.addEventListener("touchstart", handler);
    }
    return () => {
      window.removeEventListener("click", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, [orientation]);
};

export default useOrientationLock;
