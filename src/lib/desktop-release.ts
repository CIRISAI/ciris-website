// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.1.5-stable";

export const DESKTOP_RELEASE = {
  version: "3.1.5",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.1.5-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.1.5-x64.exe`, size: "345 MB" },
  macArm: { url: `${BASE}/CIRIS-3.1.5-macos-arm64.dmg`, size: "602 MB", version: "3.1.5" },
  macIntel: { url: `${BASE}/CIRIS-3.1.5-macos-x86_64.dmg`, size: "561 MB", version: "3.1.5" },
  linuxX64: { url: `${BASE}/CIRIS-3.1.5-linux-x86_64.tar.gz`, size: "484 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.1.5-linux-aarch64.tar.gz`, size: "225 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading, built and attached by hand after the tag, so it can be a version
  // behind. Google Play stays the main route.
  apk: { url: `${BASE}/CIRIS-3.1.5-stable-release.apk`, size: "258 MB", version: "3.1.5" },
  checksums: `${BASE}/CIRIS-3.1.5-installers.SHA256SUMS`,
} as const;
