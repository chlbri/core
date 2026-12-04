import { JSON_PATH } from '#scripts/constants';
import { destroy } from '#scripts/functions/destroy';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createDir, removeDir, useCwd } from '../support';

let dir: string;

const configPath = () => join(dir, JSON_PATH);

const writeConfig = (value: unknown) =>
  writeFileSync(configPath(), JSON.stringify(value));

beforeEach(() => {
  dir = createDir('core-destroy-');
  useCwd(dir);
});

afterEach(() => {
  vi.restoreAllMocks();
  removeDir(dir);
});

describe('#01 => destroy without configuration', () => {
  test('#01 => returns undefined', () => expect(destroy()).toBeUndefined());
  test('#02 => does not throw', () => expect(destroy).not.toThrow());

  test('#03 => logs the removed configuration file', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    destroy();
    expect(log).toHaveBeenCalledWith(
      'Configuration file (".bemedev.json") has been removed.',
    );
  });
});

describe('#02 => destroy with configuration and folder', () => {
  beforeEach(() => {
    writeConfig({ version: '1.0.0', path: 'analysis', files: [] });
    mkdirSync(join(dir, 'analysis/globals'), { recursive: true });
    writeFileSync(join(dir, 'analysis/globals/constants.ts'), 'export {};');
  });

  test('#01 => returns undefined', () => expect(destroy()).toBeUndefined());

  test('#02 => removes the analysis folder', () => {
    destroy();
    expect(existsSync(join(dir, 'analysis'))).toBe(false);
  });

  test('#03 => removes the nested analysed file', () => {
    destroy();
    expect(existsSync(join(dir, 'analysis/globals/constants.ts'))).toBe(false);
  });

  test('#04 => removes the configuration file', () => {
    destroy();
    expect(existsSync(configPath())).toBe(false);
  });

  test('#05 => logs the removed folder', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    destroy();
    expect(log).toHaveBeenCalledWith('Folder ("analysis") has been removed.');
  });
});

describe('#03 => destroy with configuration but no folder', () => {
  beforeEach(() => {
    writeConfig({ version: '1.0.0', path: 'analysis', files: [] });
  });

  test('#01 => returns undefined', () => expect(destroy()).toBeUndefined());

  test('#02 => still removes the configuration file', () => {
    destroy();
    expect(existsSync(configPath())).toBe(false);
  });

  test('#03 => does not throw', () => expect(destroy).not.toThrow());
});

describe('#04 => destroy with a configuration without path', () => {
  beforeEach(() => {
    writeConfig({ version: '1.0.0', files: [] });
  });

  test('#01 => removes the configuration file', () => {
    destroy();
    expect(existsSync(configPath())).toBe(false);
  });

  test('#02 => only logs the configuration removal', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    destroy();
    expect(log).toHaveBeenCalledTimes(1);
  });
});

describe('#05 => destroy when the configuration path is a folder', () => {
  beforeEach(() => {
    mkdirSync(configPath(), { recursive: true });
  });

  test('#01 => does not throw', () => expect(destroy).not.toThrow());

  test('#02 => logs the configuration removal error', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    destroy();
    expect(error).toHaveBeenCalledWith(
      'Error while removing the configuration file (".bemedev.json").',
    );
  });

  test('#03 => keeps the folder intact', () => {
    destroy();
    expect(existsSync(configPath())).toBe(true);
  });
});
