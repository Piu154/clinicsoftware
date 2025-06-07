export const checkAndUpdateBuildVersion = (
  versionKey,
  versionValue,
  preserveKeys = []
) => {
  try {
    const storedVersion = localStorage.getItem(versionKey);
    // console.log("Stored:", storedVersion);
    // console.log("Current:", versionValue);

    if (storedVersion !== versionValue) {
      console.warn(
        "Version mismatch — clearing localStorage except:",
        preserveKeys
      );

      // Backup keys to preserve
      const backup = {};
      preserveKeys.forEach((key) => {
        const val = localStorage.getItem(key);
        if (val !== null) backup[key] = val;
      });

      // Clear everything
      localStorage.clear();
      setTimeout(() => {
        localStorage.setItem(versionKey, versionValue);
        // console.log("Build version saved:", versionValue);
      }, 80);

      // Restore preserved keys
      Object.entries(backup).forEach(([key, val]) => {
        localStorage.setItem(key, val);
      });

      // Save new version
      localStorage.setItem(versionKey, versionValue);
      // console.log("Build version saved:", versionValue);
    }
  } catch (err) {
    console.error("Version check error:", err);
  }
};
