export const checkAndUpdateBuildVersion = (
  versionKey,
  versionValue,
  preserveKeys = []
) => {
  try {
    const storedVersion = localStorage.getItem(versionKey);

    if (storedVersion !== versionValue) {
      // console.log(
      //   "Version mismatch — clearing localStorage except:",
      //   preserveKeys
      // );

      // Step 1: Backup preserved keys
      const backup = {};
      preserveKeys.forEach((key) => {
        const val = localStorage.getItem(key);
        if (val !== null) backup[key] = val;
      });

      // Step 2: Clear localStorage
      localStorage.clear();

      // // Step 3: Restore preserved keys
      // Object.entries(backup).forEach(([key, val]) => {
      //   localStorage.setItem(key, val);
      // });

      setTimeout(() => {
        localStorage.setItem(versionKey, versionValue);
      }, 100);

      // console.log("✅ Version updated and preserved keys restored.");
    } else {
      // console.log("✅ Build version matches, no update needed.");
    }
  } catch (err) {
    console.error("Version check error:", err);
  }
};
