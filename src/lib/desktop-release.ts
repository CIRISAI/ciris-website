// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.1.3-stable";

export const DESKTOP_RELEASE = {
  version: "3.1.3",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.1.3-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.1.3-x64.exe`, size: "341 MB" },
  macArm: { url: `${BASE}/CIRIS-3.1.3-macos-arm64.dmg`, size: "603 MB", version: "3.1.3" },
  macIntel: { url: `${BASE}/CIRIS-3.1.3-macos-x86_64.dmg`, size: "551 MB", version: "3.1.3" },
  linuxX64: { url: `${BASE}/CIRIS-3.1.3-linux-x86_64.tar.gz`, size: "478 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.1.3-linux-aarch64.tar.gz`, size: "220 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading, built and attached by hand after the tag, so it can be a version
  // behind. Google Play stays the main route.
  apk: { url: "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.1.2-stable/CIRIS-3.1.2-stable-release.apk", size: "242 MB", version: "3.1.2" },
  checksums: `${BASE}/CIRIS-3.1.3-installers.SHA256SUMS`,
} as const;
