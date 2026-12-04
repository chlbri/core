import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.objects.readonly.is;

describe('#01 => readonly is', () => {
  test('#01 => detects a frozen object', () =>
    expect(is(Object.freeze({ a: 1 }))).toBe(true));

  test('#02 => rejects a mutable object', () => expect(is({ a: 1 })).toBe(false));

  test('#03 => detects a frozen array', () =>
    expect(is(Object.freeze([1]))).toBe(true));

  test('#04 => rejects a mutable array', () => expect(is([1])).toBe(false));
  test('#05 => considers a primitive frozen', () => expect(is(1)).toBe(true));

  test('#06 => considers a sealed empty object frozen', () =>
    expect(is(Object.seal({}))).toBe(true));
});
