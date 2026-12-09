// The current CIRIS desktop release. File names change with every version, so a
// new release means updating this one file (sizes from the release assets).
const BASE = "https://github.com/CIRISAI/CIRISAgent/releases/download/v3.0.3-stable";

export const DESKTOP_RELEASE = {
  version: "3.0.3",
  page: "https://github.com/CIRISAI/CIRISAgent/releases/tag/v3.0.3-stable",
  windows: { url: `${BASE}/CIRIS-Setup-3.0.3-x64.exe`, size: "325 MB" },
  macArm: { url: `${BASE}/CIRIS-3.0.3-macos-arm64.dmg`, size: "582 MB" },
  macIntel: { url: `${BASE}/CIRIS-3.0.3-macos-x86_64.dmg`, size: "535 MB" },
} as const;
