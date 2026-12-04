import { JSON_PATH } from '#scripts/constants';
import { lift } from '#scripts/functions/lift';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createDir, removeDir, silenceLog, useCwd } from '../support';

let dir: string;

const configPath = () => join(dir, JSON_PATH);

const writeConfig = (value: unknown) =>
  writeFileSync(configPath(), JSON.stringify(value));

beforeEach(() => {
  dir = createDir('core-lift-');
  useCwd(dir);
  silenceLog();
});

afterEach(() => {
  vi.restoreAllMocks();
  removeDir(dir);
});

describe('#01 => lift without a configuration', () => {
  test('#01 => throws when the configuration file is missing', () =>
    expect(() => lift({ exceptions: [] })).toThrow(
      'Root path not found in codebase configuration.',
    ));

  test('#02 => throws when the configuration has no path', () => {
    writeConfig({ version: '1.0.0', files: [] });
    expect(() => lift({ exceptions: [] })).toThrow(
      'Root path not found in codebase configuration.',
    );
  });
});

describe('#02 => lift with a missing folder', () => {
  beforeEach(() => {
    writeConfig({ version: '1.0.0', path: 'analysis', files: [] });
  });

  test('#01 => returns empty output', () =>
    expect(lift({ exceptions: [] })).toEqual({
      tokens: [],
      imports: [],
      directories: [],
      files: [],
    }));

  test('#02 => does not create the analysis folder', () => {
    lift({ exceptions: [] });
    expect(existsSync(join(dir, 'analysis'))).toBe(false);
  });
});

describe('#03 => lift with an empty folder', () => {
  beforeEach(() => {
    writeConfig({ version: '1.0.0', path: 'analysis', files: [] });
    mkdirSync(join(dir, 'analysis'), { recursive: true });
  });

  test('#01 => returns empty output', () =>
    expect(lift({ exceptions: [] })).toEqual({
      tokens: [],
      imports: [],
      directories: [],
      files: [],
    }));

  test('#02 => cleans the empty folder', () => {
    lift({ exceptions: [] });
    expect(existsSync(join(dir, 'analysis'))).toBe(false);
  });
});

describe('#04 => lift with an unused analysed file', () => {
  beforeEach(() => {
    writeConfig({ version: '1.0.0', path: 'analysis', files: [] });
    mkdirSync(join(dir, 'analysis/globals'), { recursive: true });
    writeFileSync(
      join(dir, 'analysis/globals/constants.ts'),
      'export const VALUE = 1;\n',
    );
  });

  test('#01 => returns empty output', () =>
    expect(lift({ exceptions: ['VALUE'] })).toEqual({
      tokens: [],
      imports: [],
      directories: [],
      files: [],
    }));

  test('#02 => cleans the analysis folder', () => {
    lift({ exceptions: ['VALUE'] });
    expect(existsSync(join(dir, 'analysis'))).toBe(false);
  });
});

describe('#05 => lift reads the JSON path constant', () => {
  test('#01 => ignores a configuration stored under another name', () => {
    writeFileSync(
      join(dir, 'other.json'),
      JSON.stringify({ version: '1.0.0', path: 'analysis', files: [] }),
    );
    expect(() => lift({ exceptions: [] })).toThrow(
      'Root path not found in codebase configuration.',
    );
  });
});
