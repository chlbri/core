import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const createDir = (prefix: string) => mkdtempSync(join(tmpdir(), prefix));

export const removeDir = (dir: string) =>
  rmSync(dir, { recursive: true, force: true });

export const useCwd = (dir: string) => vi.spyOn(process, 'cwd').mockReturnValue(dir);

export const silenceLog = () =>
  vi.spyOn(console, 'log').mockImplementation(() => {});

export const silenceWarn = () =>
  vi.spyOn(console, 'warn').mockImplementation(() => {});
