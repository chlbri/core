import { JSON_PATH } from '#scripts/constants';
import { add } from '#scripts/functions/add';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createDir, removeDir, silenceLog, silenceWarn, useCwd } from '../support';

let dir: string;

const configPath = () => join(dir, JSON_PATH);

const writeConfig = (files: string[] = []) =>
  writeFileSync(
    configPath(),
    JSON.stringify({ version: '1.0.0', path: 'analysis', files }),
  );

const readConfig = () =>
  JSON.parse(readFileSync(configPath(), 'utf8')) as { files: string[] };

beforeEach(() => {
  dir = createDir('core-add-');
  useCwd(dir);
  silenceLog();
});

afterEach(() => {
  vi.restoreAllMocks();
  removeDir(dir);
});

describe('#01 => add without files', () => {
  test('#01 => returns undefined when called without arguments', () =>
    expect(add()).toBeUndefined());

  test('#02 => warns that no files were specified', () => {
    const warn = silenceWarn();
    add();
    expect(warn).toHaveBeenCalledWith('No files specified for addition.');
  });

  test('#03 => returns undefined with an empty options object', () =>
    expect(add({})).toBeUndefined());

  test('#04 => returns undefined with an empty files array', () =>
    expect(add({ files: [] })).toBeUndefined());
});

describe('#02 => add with a matching file', () => {
  beforeEach(() => {
    writeConfig();
  });

  test('#01 => returns true for a single file string', () =>
    expect(add({ files: 'globals/constants' })).toBe(true));

  test('#02 => writes the analysed file into the root folder', () => {
    add({ files: 'globals/constants' });
    expect(existsSync(join(dir, 'analysis/globals/constants.ts'))).toBe(true);
  });

  test('#03 => records the file key in the configuration', () => {
    add({ files: 'globals/constants' });
    expect(readConfig().files).toEqual(['globals/constants']);
  });

  test('#04 => returns true for an array of files', () =>
    expect(add({ files: ['globals/constants'] })).toBe(true));

  test('#05 => matches entries sharing a directory prefix', () =>
    expect(add({ files: 'globals/' })).toBe(true));

  test('#06 => records the constants entry of the prefix', () => {
    add({ files: 'globals/' });
    expect(readConfig().files).toContain('globals/constants');
  });

  test('#07 => records the types entry of the prefix', () => {
    add({ files: 'globals/' });
    expect(readConfig().files).toContain('globals/types');
  });
});

describe('#03 => add with a non-matching file', () => {
  beforeEach(() => {
    writeConfig();
  });

  test('#01 => returns true when nothing matches', () =>
    expect(add({ files: 'does/not/exist' })).toBe(true));

  test('#02 => does not create the analysis folder', () => {
    add({ files: 'does/not/exist' });
    expect(existsSync(join(dir, 'analysis'))).toBe(false);
  });

  test('#03 => leaves the configuration files empty', () => {
    add({ files: 'does/not/exist' });
    expect(readConfig().files).toEqual([]);
  });
});

describe('#04 => add without a configuration file', () => {
  test('#01 => returns false when the configuration is missing', () =>
    expect(add({ files: 'globals/constants' })).toBe(false));

  test('#02 => does not write the analysed file', () => {
    add({ files: 'globals/constants' });
    expect(existsSync(join(dir, 'analysis/globals/constants.ts'))).toBe(false);
  });
});
