import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { SlashCommand } from './types.js';

export function loadCommands(root = join(process.cwd(), 'src', 'commands')): SlashCommand[] {
  const cmds: SlashCommand[] = [];
  for (const dir of readdirSync(root)) {
    const full = join(root, dir);
    for (const file of readdirSync(full)) {
      if (!file.endsWith('.ts')) continue;
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const mod: { default?: SlashCommand } = require(join(full, file));
      if (mod.default) cmds.push(mod.default);
    }
  }
  return cmds;
}