// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.0.12-stable";
// The signed release APK is built and attached by hand after the tag; until the
// 3.0.12 one is attached, the sideload link stays on the last signed APK.
const APK_BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.0.11-stable";

export const DESKTOP_RELEASE = {
  version: "3.0.12",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.0.12-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.0.12-x64.exe`, size: "330 MB" },
  macArm: { url: `${BASE}/CIRIS-3.0.12-macos-arm64.dmg`, size: "576 MB" },
  macIntel: { url: `${BASE}/CIRIS-3.0.12-macos-x86_64.dmg`, size: "543 MB" },
  linuxX64: { url: `${BASE}/CIRIS-3.0.12-linux-x86_64.tar.gz`, size: "466 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.0.12-linux-aarch64.tar.gz`, size: "216 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading. Google Play stays the main route.
  apk: { url: `${APK_BASE}/CIRIS-3.0.11-stable-release.apk`, size: "234 MB" },
  checksums: `${BASE}/CIRIS-3.0.12-installers.SHA256SUMS`,
} as const;
