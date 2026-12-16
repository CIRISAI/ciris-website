// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.0.11-stable";

export const DESKTOP_RELEASE = {
  version: "3.0.11",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.0.11-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.0.11-x64.exe`, size: "328 MB" },
  macArm: { url: `${BASE}/CIRIS-3.0.11-macos-arm64.dmg`, size: "580 MB" },
  macIntel: { url: `${BASE}/CIRIS-3.0.11-macos-x86_64.dmg`, size: "547 MB" },
  linuxX64: { url: `${BASE}/CIRIS-3.0.11-linux-x86_64.tar.gz`, size: "462 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.0.11-linux-aarch64.tar.gz`, size: "213 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading. Google Play stays the main route.
  apk: { url: `${BASE}/CIRIS-3.0.11-stable-release.apk`, size: "234 MB" },
  checksums: `${BASE}/CIRIS-3.0.11-installers.SHA256SUMS`,
} as const;
