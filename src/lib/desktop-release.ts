// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.0.5-stable";

export const DESKTOP_RELEASE = {
  version: "3.0.5",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.0.5-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.0.5-x64.exe`, size: "327 MB" },
  macArm: { url: `${BASE}/CIRIS-3.0.5-macos-arm64.dmg`, size: "592 MB" },
  macIntel: { url: `${BASE}/CIRIS-3.0.5-macos-x86_64.dmg`, size: "546 MB" },
  linuxX64: { url: `${BASE}/CIRIS-3.0.5-linux-x86_64.tar.gz`, size: "460 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.0.5-linux-aarch64.tar.gz`, size: "211 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading. Google Play stays the main route.
  apk: { url: `${BASE}/CIRIS-3.0.5-stable-release.apk`, size: "227 MB" },
  checksums: `${BASE}/CIRIS-3.0.5-installers.SHA256SUMS`,
} as const;
