import { typings } from '#core/features/booleans/typings/all';

describe('#01 => typings', () => {
  test('#01 => is a function', () => expect(typeof typings).toBe('function'));
  test('#02 => main returns undefined', () => expect(typings(true)).toBeUndefined());

  test('#03 => forceCast returns undefined', () =>
    expect(typings.forceCast(0)).toBeUndefined());

  test('#04 => is returns undefined', () =>
    expect(typings.is(true)).toBeUndefined());

  test('#05 => type is undefined', () => expect(typings.type).toBeUndefined());

  test('#06 => true is a function', () =>
    expect(typeof typings.true).toBe('function'));

  test('#07 => false is a function', () =>
    expect(typeof typings.false).toBe('function'));
});
