import { BIN, DEFAULT_ROOT, JSON_PATH, PATH } from '#scripts/constants';

describe('#01 => constants', () => {
  test('#01 => DEFAULT_ROOT points to the ".bemedev" folder', () =>
    expect(DEFAULT_ROOT).toBe('.bemedev'));

  test('#02 => JSON_PATH points to the ".bemedev.json" file', () =>
    expect(JSON_PATH).toBe('.bemedev.json'));

  test('#03 => BIN exposes the "bemedev" binary name', () =>
    expect(BIN).toBe('bemedev'));

  test('#04 => PATH exposes the "#bemedev/*" tsconfig alias', () =>
    expect(PATH).toBe('#bemedev/*'));
});
