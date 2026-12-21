// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.0.13-stable";
// The signed release APK is built and attached by hand after the tag.
const APK_BASE = BASE;

export const DESKTOP_RELEASE = {
  version: "3.0.13",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.0.13-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.0.13-x64.exe`, size: "331 MB" },
  macArm: { url: `${BASE}/CIRIS-3.0.13-macos-arm64.dmg`, size: "593 MB" },
  macIntel: { url: `${BASE}/CIRIS-3.0.13-macos-x86_64.dmg`, size: "547 MB" },
  linuxX64: { url: `${BASE}/CIRIS-3.0.13-linux-x86_64.tar.gz`, size: "467 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.0.13-linux-aarch64.tar.gz`, size: "216 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading. Google Play stays the main route.
  apk: { url: `${APK_BASE}/CIRIS-3.0.13-stable-release.apk`, size: "244 MB" },
  checksums: `${BASE}/CIRIS-3.0.13-installers.SHA256SUMS`,
} as const;
