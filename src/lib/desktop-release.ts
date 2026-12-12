// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.0.7-stable";
// The signed release APK for 3.0.7 is not attached yet; keep 3.0.6's until it is.
const APK_BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.0.6-stable";

export const DESKTOP_RELEASE = {
  version: "3.0.7",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.0.7-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.0.7-x64.exe`, size: "327 MB" },
  macArm: { url: `${BASE}/CIRIS-3.0.7-macos-arm64.dmg`, size: "568 MB" },
  macIntel: { url: `${BASE}/CIRIS-3.0.7-macos-x86_64.dmg`, size: "542 MB" },
  linuxX64: { url: `${BASE}/CIRIS-3.0.7-linux-x86_64.tar.gz`, size: "462 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.0.7-linux-aarch64.tar.gz`, size: "213 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading. Google Play stays the main route.
  apk: { url: `${APK_BASE}/CIRIS-3.0.6-stable-release.apk`, size: "230 MB" },
  checksums: `${BASE}/CIRIS-3.0.7-installers.SHA256SUMS`,
} as const;
