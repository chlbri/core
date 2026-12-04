import { castings, typings } from '#core/features/objects/index';

describe('#01 => objects index', () => {
  test('#01 => exposes castings', () => expect(typeof castings).toBe('function'));
  test('#02 => exposes typings', () => expect(typeof typings).toBe('function'));

  test('#03 => castings keeps the values', () =>
    expect(castings({ a: 1 })).toEqual({ a: 1 }));

  test('#04 => typings yields undefined', () =>
    expect(typings({ a: 1 })).toBeUndefined());
});
