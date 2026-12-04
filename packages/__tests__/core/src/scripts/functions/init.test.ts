import { DEFAULT_ROOT, JSON_PATH, PATH } from '#scripts/constants';
import { init } from '#scripts/functions/init';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createDir, removeDir, silenceLog, useCwd } from '../support';

let dir: string;
let log: ReturnType<typeof silenceLog>;

const configPath = () => join(dir, JSON_PATH);

const readConfig = () =>
  JSON.parse(readFileSync(configPath(), 'utf8')) as {
    path: string;
    files: string[];
  };

beforeEach(() => {
  dir = createDir('core-init-');
  useCwd(dir);
  log = silenceLog();
});

afterEach(() => {
  vi.restoreAllMocks();
  removeDir(dir);
});

describe('#01 => init with default options', () => {
  test('#01 => returns true', () => expect(init()).toBe(true));

  test('#02 => creates the default "analysis" folder', () => {
    init();
    expect(existsSync(join(dir, DEFAULT_ROOT))).toBe(true);
  });

  test('#03 => creates the default configuration file', () => {
    init();
    expect(existsSync(configPath())).toBe(true);
  });

  test('#04 => records the default root in the configuration', () => {
    init();
    expect(readConfig().path).toBe(DEFAULT_ROOT);
  });

  test('#05 => records the generated type files', () => {
    init();
    expect(readConfig().files.length).toBeGreaterThan(0);
  });

  test('#06 => injects the "bemedev" binary name in the logs', () => {
    init();
    expect(log).toHaveBeenCalledWith(
      expect.stringContaining('bemedev initialization completed successfully!'),
    );
  });
});

describe('#02 => init with a custom root', () => {
  test('#01 => returns true', () => expect(init({ root: 'custom' })).toBe(true));

  test('#02 => creates the custom folder', () => {
    init({ root: 'custom' });
    expect(existsSync(join(dir, 'custom'))).toBe(true);
  });

  test('#03 => records the custom root in the configuration', () => {
    init({ root: 'custom' });
    expect(readConfig().path).toBe('custom');
  });
});

describe('#03 => init with a custom JSON path', () => {
  test('#01 => returns true', () =>
    expect(init({ json: 'custom.json' })).toBe(true));

  test('#02 => creates the custom configuration file', () => {
    init({ json: 'custom.json' });
    expect(existsSync(join(dir, 'custom.json'))).toBe(true);
  });

  test('#03 => does not create the default configuration file', () => {
    init({ json: 'custom.json' });
    expect(existsSync(configPath())).toBe(false);
  });
});

describe('#04 => init with an existing tsconfig', () => {
  beforeEach(() => {
    writeFileSync(join(dir, 'tsconfig.json'), JSON.stringify({}));
  });

  test('#01 => returns true', () => expect(init()).toBe(true));

  test('#02 => registers the "#bemedev/*" path alias', () => {
    init();
    const tsconfig = JSON.parse(readFileSync(join(dir, 'tsconfig.json'), 'utf8'));
    expect(tsconfig.compilerOptions.paths[PATH]).toEqual(['./.bemedev/*']);
  });

  test('#03 => still creates the configuration file', () => {
    init();
    expect(existsSync(configPath())).toBe(true);
  });
});

describe('#05 => init is idempotent', () => {
  test('#01 => returns true on a second call', () => {
    init();
    expect(init()).toBe(true);
  });
});

describe('#06 => init failures', () => {
  test('#01 => returns false when the root path is a file', () => {
    writeFileSync(join(dir, DEFAULT_ROOT), '');
    expect(init()).toBe(false);
  });

  test('#02 => returns false when the tsconfig is malformed', () => {
    writeFileSync(join(dir, 'tsconfig.json'), '{');
    expect(init()).toBe(false);
  });

  test('#03 => returns false when the JSON folder is missing', () =>
    expect(init({ json: 'missing-dir/config.json' })).toBe(false));
});
