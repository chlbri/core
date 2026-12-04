import * as _typings from '@bemedev/core/lib/globals/typings';

const dynamic = _typings.functions.dynamic;

describe('#00 => typings dynamic', () => {
  test('#01 => is a function', () => expect(typeof dynamic).toBe('function'));

  test('#02 => returns undefined with one argument', () =>
    expect(dynamic(1)).toBeUndefined());

  test('#03 => returns undefined with args', () =>
    expect(dynamic(1, 2)).toBeUndefined());
});
