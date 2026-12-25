// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.1.2-stable";
// The signed release APK is built and attached by hand after the tag.
const APK_BASE = BASE;

export const DESKTOP_RELEASE = {
  version: "3.1.2",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.1.2-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.1.2-x64.exe`, size: "336 MB" },
  macArm: { url: `${BASE}/CIRIS-3.1.2-macos-arm64.dmg`, size: "591 MB", version: "3.1.2" },
  macIntel: { url: `${BASE}/CIRIS-3.1.2-macos-x86_64.dmg`, size: "552 MB", version: "3.1.2" },
  linuxX64: { url: `${BASE}/CIRIS-3.1.2-linux-x86_64.tar.gz`, size: "473 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.1.2-linux-aarch64.tar.gz`, size: "220 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading. Google Play stays the main route.
  apk: { url: `${APK_BASE}/CIRIS-3.1.2-stable-release.apk`, size: "242 MB" },
  checksums: `${BASE}/CIRIS-3.1.2-installers.SHA256SUMS`,
} as const;
