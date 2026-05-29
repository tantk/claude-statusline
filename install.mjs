#!/usr/bin/env node
// Installs the ccstatusline-based Claude Code statusline on this machine.
// - Merges the `statusLine` block into ~/.claude/settings.json (preserves all other keys)
// - Copies ccstatusline-settings.json -> ~/.config/ccstatusline/settings.json
// Cross-platform (macOS / Linux / Windows). Requires Node.js.

import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const home = homedir();

// 1) ccstatusline layout
const layoutSrc = join(here, "ccstatusline-settings.json");
const layoutDestDir = join(home, ".config", "ccstatusline");
const layoutDest = join(layoutDestDir, "settings.json");
mkdirSync(layoutDestDir, { recursive: true });
if (existsSync(layoutDest)) {
  copyFileSync(layoutDest, layoutDest + ".bak");
  console.log(`Backed up existing layout -> ${layoutDest}.bak`);
}
copyFileSync(layoutSrc, layoutDest);
console.log(`Installed layout -> ${layoutDest}`);

// 2) statusLine block in Claude settings
const claudeDir = join(home, ".claude");
const settingsPath = join(claudeDir, "settings.json");
mkdirSync(claudeDir, { recursive: true });

let settings = {};
if (existsSync(settingsPath)) {
  const raw = readFileSync(settingsPath, "utf8").trim();
  if (raw) {
    try {
      settings = JSON.parse(raw);
    } catch (e) {
      console.error(`ERROR: ${settingsPath} is not valid JSON. Aborting so nothing is lost.`);
      console.error(String(e));
      process.exit(1);
    }
  }
  copyFileSync(settingsPath, settingsPath + ".bak");
  console.log(`Backed up existing settings -> ${settingsPath}.bak`);
}

settings.statusLine = {
  type: "command",
  command: "npx -y ccstatusline@latest",
  padding: 0,
};

writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + "\n", "utf8");
console.log(`Merged statusLine block -> ${settingsPath}`);

console.log("\nDone. Restart Claude Code (or start a new session) to see the statusline.");
console.log("First render may take a moment while `npx` fetches ccstatusline.");
