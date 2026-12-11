// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.0.6-stable";

export const DESKTOP_RELEASE = {
  version: "3.0.6",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.0.6-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.0.6-x64.exe`, size: "326 MB" },
  macArm: { url: `${BASE}/CIRIS-3.0.6-macos-arm64.dmg`, size: "582 MB" },
  macIntel: { url: `${BASE}/CIRIS-3.0.6-macos-x86_64.dmg`, size: "536 MB" },
  linuxX64: { url: `${BASE}/CIRIS-3.0.6-linux-x86_64.tar.gz`, size: "460 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.0.6-linux-aarch64.tar.gz`, size: "212 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading. Google Play stays the main route.
  apk: { url: `${BASE}/CIRIS-3.0.6-stable-release.apk`, size: "230 MB" },
  checksums: `${BASE}/CIRIS-3.0.6-installers.SHA256SUMS`,
} as const;
