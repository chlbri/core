import * as _castings from '@bemedev/core/lib/globals/castings';

const forceCast = _castings.functions.forceCast;

describe('#00 => forceCast', () => {
  const obj = { a: 1 };
  const fn = () => 1;

  test('#01 => returns a number', () =>
    expect(forceCast<[number], number>(5)).toBe(5));

  test('#02 => returns the same object', () =>
    expect(forceCast<[], object>(obj)).toBe(obj));

  test('#03 => returns the same function', () =>
    expect(forceCast<[], number>(fn)).toBe(fn));
});
