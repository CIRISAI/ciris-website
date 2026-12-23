// The current CIRIS release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets, decimal MB).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.1.1-stable";
// Until the Mac installers of 3.1.1 are on the page (their build waits for a machine), the Mac stays on the release before.
const MAC_BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.1.0-stable";
// The signed release APK is built and attached by hand after the tag.
const APK_BASE = BASE;

export const DESKTOP_RELEASE = {
  version: "3.1.1",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.1.1-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.1.1-x64.exe`, size: "335 MB" },
  macArm: { url: `${MAC_BASE}/CIRIS-3.1.0-macos-arm64.dmg`, size: "581 MB", version: "3.1.0" },
  macIntel: { url: `${MAC_BASE}/CIRIS-3.1.0-macos-x86_64.dmg`, size: "548 MB", version: "3.1.0" },
  linuxX64: { url: `${BASE}/CIRIS-3.1.1-linux-x86_64.tar.gz`, size: "472 MB" },
  linuxArm: { url: `${BASE}/CIRIS-3.1.1-linux-aarch64.tar.gz`, size: "219 MB" },
  // Signed release build (ai.ciris.mobile) for sideloading. Google Play stays the main route.
  apk: { url: `${APK_BASE}/CIRIS-3.1.1-stable-release.apk`, size: "254 MB" },
  checksums: `${BASE}/CIRIS-3.1.1-installers.SHA256SUMS`,
} as const;
