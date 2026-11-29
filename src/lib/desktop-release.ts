// The current CIRIS desktop release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v2.24.0-stable";

export const DESKTOP_RELEASE = {
  version: "2.24.0",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v2.24.0-stable",
  windows: { url: `${BASE}/CIRIS-Setup-2.24.0-x64.exe`, size: "338 MB" },
  macArm: { url: `${BASE}/CIRIS-2.24.0-macos-arm64.dmg`, size: "599 MB" },
  macIntel: { url: `${BASE}/CIRIS-2.24.0-macos-x86_64.dmg`, size: "556 MB" },
} as const;
