import { castings as castingsAll } from '#core/features/booleans/castings/all';
import { castings, typings } from '#core/features/booleans/index';
import { typings as typingsAll } from '#core/features/booleans/typings/all';

describe('#01 => index', () => {
  test('#01 => re-exports castings', () => expect(castings).toBe(castingsAll));
  test('#02 => re-exports typings', () => expect(typings).toBe(typingsAll));

  test('#03 => castings is callable', () =>
    expect(typeof castings).toBe('function'));

  test('#04 => typings is callable', () => expect(typeof typings).toBe('function'));
});
