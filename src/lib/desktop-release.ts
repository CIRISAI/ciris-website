// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.0.4-stable";

export const DESKTOP_RELEASE = {
  version: "3.0.4",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.0.4-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.0.4-x64.exe`, size: "326 MB" },
  macArm: { url: `${BASE}/CIRIS-3.0.4-macos-arm64.dmg`, size: "582 MB" },
  macIntel: { url: `${BASE}/CIRIS-3.0.4-macos-x86_64.dmg`, size: "534 MB" },
  linuxX64: { url: `${BASE}/CIRIS-3.0.4-linux-x86_64.tar.gz`, size: "459 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.0.4-linux-aarch64.tar.gz`, size: "211 MB" },
  // Debug-signed build (ai.ciris.mobile.debug): installs beside the Play app. Google Play stays the main route.
  apk: { url: `${BASE}/CIRIS-3.0.4-stable-debug.apk`, size: "242 MB" },
  checksums: `${BASE}/CIRIS-3.0.4-installers.SHA256SUMS`,
} as const;
