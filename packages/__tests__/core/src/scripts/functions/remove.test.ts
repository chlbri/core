import { JSON_PATH } from '#scripts/constants';
import { remove } from '#scripts/functions/remove';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createDir, removeDir, silenceLog, silenceWarn, useCwd } from '../support';

let dir: string;

const configPath = () => join(dir, JSON_PATH);

const writeConfig = (value: unknown) =>
  writeFileSync(configPath(), JSON.stringify(value));

const writeTrackedConfig = (files: string[]) =>
  writeConfig({ version: '1.0.0', path: 'analysis', files });

const readConfig = () =>
  JSON.parse(readFileSync(configPath(), 'utf8')) as { files: string[] };

const writeAnalysedFile = (relativePath: string) => {
  const target = join(dir, 'analysis', relativePath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, 'export {};');
  return target;
};

beforeEach(() => {
  dir = createDir('core-remove-');
  useCwd(dir);
  silenceLog();
});

afterEach(() => {
  vi.restoreAllMocks();
  removeDir(dir);
});

describe('#01 => remove without files', () => {
  test('#01 => returns undefined when called without arguments', () =>
    expect(remove()).toBeUndefined());

  test('#02 => warns that no files were specified', () => {
    const warn = silenceWarn();
    remove();
    expect(warn).toHaveBeenCalledWith('No files specified for removal.');
  });

  test('#03 => returns undefined with an empty options object', () =>
    expect(remove({})).toBeUndefined());

  test('#04 => returns undefined with an empty files array', () =>
    expect(remove({ files: [] })).toBeUndefined());
});

describe('#02 => remove a safe file', () => {
  let target: string;

  beforeEach(() => {
    writeTrackedConfig(['globals/constants']);
    target = writeAnalysedFile('globals/constants.ts');
  });

  test('#01 => returns true for a single file string', () =>
    expect(remove({ files: 'globals/constants' })).toBe(true));

  test('#02 => deletes the analysed file', () => {
    remove({ files: 'globals/constants' });
    expect(existsSync(target)).toBe(false);
  });

  test('#03 => clears the file key from the configuration', () => {
    remove({ files: 'globals/constants' });
    expect(readConfig().files).toEqual([]);
  });

  test('#04 => returns true for an array of files', () =>
    expect(remove({ files: ['globals/constants'] })).toBe(true));
});

describe('#03 => remove without a configuration file', () => {
  test('#01 => returns false', () =>
    expect(remove({ files: 'globals/constants' })).toBe(false));

  test('#02 => does not throw', () =>
    expect(() => remove({ files: 'globals/constants' })).not.toThrow());
});

describe('#04 => remove a file not tracked in the configuration', () => {
  let target: string;

  beforeEach(() => {
    writeTrackedConfig([]);
    target = writeAnalysedFile('globals/constants.ts');
  });

  test('#01 => returns undefined when nothing can be removed', () =>
    expect(remove({ files: 'globals/constants' })).toBeUndefined());

  test('#02 => keeps the analysed file on disk', () => {
    remove({ files: 'globals/constants' });
    expect(existsSync(target)).toBe(true);
  });
});

describe('#05 => remove a file imported elsewhere', () => {
  beforeEach(() => {
    writeTrackedConfig(['features/arrays/types', 'globals/types']);
    writeAnalysedFile('features/arrays/types.ts');
    writeAnalysedFile('globals/types.ts');
  });

  test('#01 => returns undefined when the file cannot be removed', () =>
    expect(remove({ files: 'globals/types' })).toBeUndefined());

  test('#02 => keeps the imported file on disk', () => {
    remove({ files: 'globals/types' });
    expect(existsSync(join(dir, 'analysis/globals/types.ts'))).toBe(true);
  });

  test('#03 => keeps the importing file on disk', () => {
    remove({ files: 'globals/types' });
    expect(existsSync(join(dir, 'analysis/features/arrays/types.ts'))).toBe(true);
  });
});

describe('#06 => remove safe and imported files together', () => {
  beforeEach(() => {
    writeTrackedConfig(['features/arrays/types', 'globals/types']);
    writeAnalysedFile('features/arrays/types.ts');
    writeAnalysedFile('globals/types.ts');
  });

  test('#01 => returns true when at least one file is safe', () =>
    expect(remove({ files: ['features/arrays/types', 'globals/types'] })).toBe(
      true,
    ));

  test('#02 => deletes the safe file', () => {
    remove({ files: ['features/arrays/types', 'globals/types'] });
    expect(existsSync(join(dir, 'analysis/features/arrays/types.ts'))).toBe(false);
  });

  test('#03 => keeps the imported file', () => {
    remove({ files: ['features/arrays/types', 'globals/types'] });
    expect(existsSync(join(dir, 'analysis/globals/types.ts'))).toBe(true);
  });
});

describe('#07 => remove with a malformed configuration', () => {
  test('#01 => returns false when files is missing', () => {
    writeConfig({ version: '1.0.0', path: 'analysis' });
    expect(remove({ files: 'globals/constants' })).toBe(false);
  });

  test('#02 => returns false when the root path is missing', () => {
    writeConfig({ version: '1.0.0', files: [] });
    expect(remove({ files: 'globals/constants' })).toBe(false);
  });
});

describe('#08 => remove when the target cannot be unlinked', () => {
  beforeEach(() => {
    writeTrackedConfig(['globals/constants']);
    mkdirSync(join(dir, 'analysis/globals/constants.ts'), { recursive: true });
  });

  test('#01 => still returns true', () =>
    expect(remove({ files: 'globals/constants' })).toBe(true));

  test('#02 => keeps the file key in the configuration', () => {
    remove({ files: 'globals/constants' });
    expect(readConfig().files).toEqual(['globals/constants']);
  });
});
