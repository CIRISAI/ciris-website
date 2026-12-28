// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.1.4-stable";

export const DESKTOP_RELEASE = {
  version: "3.1.4",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.1.4-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.1.4-x64.exe`, size: "343 MB" },
  macArm: { url: `${BASE}/CIRIS-3.1.4-macos-arm64.dmg`, size: "595 MB", version: "3.1.4" },
  macIntel: { url: `${BASE}/CIRIS-3.1.4-macos-x86_64.dmg`, size: "556 MB", version: "3.1.4" },
  linuxX64: { url: `${BASE}/CIRIS-3.1.4-linux-x86_64.tar.gz`, size: "481 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.1.4-linux-aarch64.tar.gz`, size: "223 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading, built and attached by hand after the tag, so it can be a version
  // behind. Google Play stays the main route.
  apk: { url: `${BASE}/CIRIS-3.1.4-stable-release.apk`, size: "251 MB", version: "3.1.4" },
  checksums: `${BASE}/CIRIS-3.1.4-installers.SHA256SUMS`,
} as const;
