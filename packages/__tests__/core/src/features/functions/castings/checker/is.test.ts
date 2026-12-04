import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.functions.checker.is;

describe('#00 => checker is', () => {
  test('#01 => single-param arrow is a checker', () =>
    expect(is((v: unknown) => !!v)).toBe(true));

  test('#02 => single-param guard is a checker', () => {
    const guard = (v: unknown): v is number => typeof v === 'number';
    expect(is(guard)).toBe(true);
  });

  test('#03 => zero-param function is not a checker', () =>
    expect(is(() => true)).toBe(false));

  test('#04 => two-param function is not a checker', () => {
    expect(is((a: unknown, b: unknown) => !!a && !!b)).toBe(false);
  });

  test('#05 => class is not a checker', () => {
    class Foo {}
    expect(is(Foo)).toBe(false);
  });

  test('#06 => object is not a checker', () => expect(is({})).toBe(false));
  test('#07 => null is not a checker', () => expect(is(null)).toBe(false));

  test('#08 => default-param function is not a checker', () =>
    expect(is((v: unknown = 1) => !!v)).toBe(false));
});
