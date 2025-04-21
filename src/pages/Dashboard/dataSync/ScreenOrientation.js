import React, { useState, useEffect } from "react";

const getOrientation = () => {
  if (window.screen.orientation) {
    return window.screen.orientation.type;
  } else {
    return window.innerWidth > window.innerHeight ? "landscape" : "portrait";
  }
};

export const useScreenOrientation = () => {
  const [orientation, setOrientation] = useState(getOrientation());

  useEffect(() => {
    const handleOrientationChange = () => {
      setOrientation(getOrientation());
    };

    if (window.screen.orientation) {
      window.screen.orientation.addEventListener(
        "change",
        handleOrientationChange
      );
    } else {
      window.addEventListener("resize", handleOrientationChange);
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
    };
  }, []);

  return orientation;
};
