import { DEFAULT_ROOT, JSON_PATH, PATH } from '#scripts/constants';
import { softInit } from '#scripts/functions/softInit';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createDir, removeDir, silenceLog, useCwd } from '../support';

let dir: string;
let log: ReturnType<typeof silenceLog>;

const configPath = () => join(dir, JSON_PATH);

const writeConfig = (target = configPath(), files: string[] = []) =>
  writeFileSync(
    target,
    JSON.stringify({ version: '1.0.0', path: DEFAULT_ROOT, files }),
  );

const writeTsconfig = (mapping: string[] = ['./.bemedev/*'], key = PATH) =>
  writeFileSync(
    join(dir, 'tsconfig.json'),
    JSON.stringify({ compilerOptions: { paths: { [key]: mapping } } }),
  );

const makeFolder = (root = DEFAULT_ROOT) =>
  mkdirSync(join(dir, root), { recursive: true });

const readConfig = (target = configPath()) =>
  JSON.parse(readFileSync(target, 'utf8')) as { files: string[] };

beforeEach(() => {
  dir = createDir('core-soft-init-');
  useCwd(dir);
  log = silenceLog();
});

afterEach(() => {
  vi.restoreAllMocks();
  removeDir(dir);
});

describe('#01 => softInit with all prerequisites', () => {
  beforeEach(() => {
    writeConfig();
    makeFolder();
    writeTsconfig();
  });

  test('#01 => returns true', () => expect(softInit()).toBe(true));

  test('#02 => regenerates the type files', () => {
    softInit();
    expect(readConfig().files).toContain('globals/types');
  });

  test('#03 => keeps the configuration file', () => {
    softInit();
    expect(existsSync(configPath())).toBe(true);
  });

  test('#04 => injects the "bemedev" binary name in the logs', () => {
    softInit();
    expect(log).toHaveBeenCalledWith(
      expect.stringContaining('bemedev soft initialization completed successfully!'),
    );
  });
});

describe('#02 => softInit without a configuration file', () => {
  beforeEach(() => {
    makeFolder();
    writeTsconfig();
  });

  test('#01 => returns false', () => expect(softInit()).toBe(false));

  test('#02 => does not create the configuration file', () => {
    softInit();
    expect(existsSync(configPath())).toBe(false);
  });
});

describe('#03 => softInit without a tsconfig', () => {
  beforeEach(() => {
    writeConfig();
    makeFolder();
  });

  test('#01 => returns false', () => expect(softInit()).toBe(false));

  test('#02 => keeps the analysed files untouched', () => {
    softInit();
    expect(readConfig().files).toEqual([]);
  });
});

describe('#04 => softInit with a wrong tsconfig mapping', () => {
  test('#01 => returns false for another mapping', () => {
    writeConfig();
    makeFolder();
    writeTsconfig(['./other/*']);
    expect(softInit()).toBe(false);
  });

  test('#02 => returns false when paths are missing', () => {
    writeConfig();
    makeFolder();
    writeFileSync(join(dir, 'tsconfig.json'), JSON.stringify({}));
    expect(softInit()).toBe(false);
  });
});

describe('#05 => softInit with a missing folder', () => {
  beforeEach(() => {
    writeConfig();
    writeTsconfig();
  });

  test('#01 => returns true', () => expect(softInit()).toBe(true));

  test('#02 => recreates the folder', () => {
    softInit();
    expect(existsSync(join(dir, DEFAULT_ROOT))).toBe(true);
  });
});

describe('#06 => softInit with a custom root', () => {
  beforeEach(() => {
    writeConfig();
    makeFolder('custom');
    writeTsconfig(['./custom/*']);
  });

  test('#01 => returns true', () => expect(softInit({ root: 'custom' })).toBe(true));

  test('#02 => regenerates the types inside the custom folder', () => {
    softInit({ root: 'custom' });
    expect(existsSync(join(dir, 'custom/globals/types.ts'))).toBe(true);
  });
});

describe('#07 => softInit with a custom JSON path', () => {
  const customPath = () => join(dir, 'custom.json');

  beforeEach(() => {
    writeConfig(customPath());
    makeFolder();
    writeTsconfig();
  });

  test('#01 => returns true', () =>
    expect(softInit({ json: 'custom.json' })).toBe(true));

  test('#02 => rewrites the custom configuration file', () => {
    softInit({ json: 'custom.json' });
    expect(readConfig(customPath()).files).toContain('globals/types');
  });
});

describe('#08 => softInit with a malformed tsconfig', () => {
  test('#01 => throws when the tsconfig cannot be parsed', () => {
    writeConfig();
    makeFolder();
    writeFileSync(join(dir, 'tsconfig.json'), '{');
    expect(() => softInit()).toThrow();
  });
});
