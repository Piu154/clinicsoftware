// src/components/common/VersionCheckWrapper.jsx
import { useEffect } from "react";
import { checkAndUpdateBuildVersion } from "../../utils/checkBuildVersion";

export default function VersionCheckWrapper({ children }) {
  useEffect(() => {
    checkAndUpdateBuildVersion("app_build_version", "2025-06-10-v2", [
      "isLogin",
      "lastRoute",
    ]);
  }, []);

  return children;
}
