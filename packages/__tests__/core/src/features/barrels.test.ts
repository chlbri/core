import base from '#core/features/strings/castings/index';

Object.defineProperty(base, 'length', {
  configurable: true,
  value: base.length,
  writable: true,
});

const features = await import('#core/features/index');

describe('#01 => arrays barrel', () => {
  test('#00 => exposes castings', () =>
    expect(typeof features.arrays.castings).toBe('function'));

  test('#01 => exposes typings', () =>
    expect(typeof features.arrays.typings).toBe('function'));
});

describe('#02 => booleans barrel', () => {
  test('#00 => exposes castings', () =>
    expect(typeof features.booleans.castings).toBe('function'));

  test('#01 => exposes typings', () =>
    expect(typeof features.booleans.typings).toBe('function'));
});

describe('#03 => common barrel', () => {
  test('#00 => exposes castings', () =>
    expect(typeof features.common.castings).toBe('function'));

  test('#01 => exposes typings', () =>
    expect(typeof features.common.typings).toBe('function'));
});

describe('#04 => functions barrel', () => {
  test('#00 => exposes the functions namespace', () =>
    expect(typeof features.functions.functions).toBe('object'));

  test('#01 => exposes switchV', () =>
    expect(typeof features.functions.functions.switchV).toBe('function'));
});

describe('#05 => numbers barrel', () => {
  test('#00 => exposes castings', () =>
    expect(typeof features.numbers.castings).toBe('function'));

  test('#01 => exposes typings', () =>
    expect(typeof features.numbers.typings).toBe('function'));
});

describe('#06 => objects barrel', () => {
  test('#00 => exposes castings', () =>
    expect(typeof features.objects.castings).toBe('function'));

  test('#01 => exposes typings', () =>
    expect(typeof features.objects.typings).toBe('function'));
});

describe('#07 => promises barrel', () => {
  test('#00 => is an object', () => expect(typeof features.promises).toBe('object'));
});

describe('#08 => strings barrel', () => {
  test('#00 => exposes castings', () =>
    expect(typeof features.strings.castings).toBe('function'));

  test('#01 => exposes CONSTANTS', () =>
    expect(typeof features.strings.CONSTANTS).toBe('object'));

  test('#02 => exposes typings', () =>
    expect(typeof features.strings.typings).toBe('function'));
});

describe('#09 => typescript barrel', () => {
  test('#00 => exposes extractFromFile', () =>
    expect(typeof features.typescript.extractFromFile).toBe('function'));

  test('#01 => exposes findFirstCallExpression', () =>
    expect(typeof features.typescript.findFirstCallExpression).toBe('function'));

  test('#02 => exposes parseObject', () =>
    expect(typeof features.typescript.parseObject).toBe('function'));

  test('#03 => exposes resolveType', () =>
    expect(typeof features.typescript.resolveType).toBe('function'));
});
