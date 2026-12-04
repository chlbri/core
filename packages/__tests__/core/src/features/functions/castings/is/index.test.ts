import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.functions.is;

describe('#00 => is', () => {
  test('#01 => arrow is a function', () => expect(is(() => 1)).toBe(true));

  test('#02 => function is a function', () => {
    expect(is(function fn() {})).toBe(true);
  });

  test('#03 => class is a function', () => {
    class Foo {}
    expect(is(Foo)).toBe(true);
  });

  test('#04 => object is not a function', () => expect(is({})).toBe(false));
  test('#05 => null is not a function', () => expect(is(null)).toBe(false));

  test('#06 => undefined is not a function', () =>
    expect(is(undefined)).toBe(false));

  test('#07 => number is not a function', () => expect(is(5)).toBe(false));
  test('#08 => string is not a function', () => expect(is('a')).toBe(false));
});
