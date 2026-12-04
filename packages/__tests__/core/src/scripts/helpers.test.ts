import { getCodebase, getFile } from '#scripts/helpers';

describe('#01 => getFile', () => {
  const file = getFile();

  test('#01 => returns an object', () => expect(typeof file).toBe('object'));

  test('#02 => exposes the CODEBASE_ANALYSIS record', () =>
    expect(file.CODEBASE_ANALYSIS).toBeDefined());

  test('#03 => exposes the optional STATS record', () =>
    expect(file.STATS).toBeDefined());

  test('#04 => keeps a known analysis entry', () =>
    expect(file.CODEBASE_ANALYSIS['globals/constants']).toBeDefined());
});

describe('#02 => getCodebase', () => {
  const codebase = getCodebase();

  test('#01 => returns the analysed codebase record', () =>
    expect(codebase).toEqual(getFile().CODEBASE_ANALYSIS));

  test('#02 => contains at least one file entry', () =>
    expect(Object.keys(codebase).length).toBeGreaterThan(0));

  test('#03 => keys entries by their dot-free relative path', () =>
    expect(codebase['globals/constants'].relativePath).toBe('globals/constants.ts'));
});
