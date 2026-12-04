import * as _castings from '@bemedev/core/lib/globals/castings';

const dynamic = _castings.functions.dynamic;

describe('#00 => dynamic', () => {
  const fn = () => 42;
  const fn2 = (n: number) => n as 2;

  test('#01 => returns a function', () =>
    expect(typeof dynamic(1)).toBe('function'));
  test('#02 => returned function is identity', () =>
    expect(dynamic(1)(fn)).toBe(fn));

  test('#03 => ignores args and returns identity', () =>
    expect(dynamic(1, 2)(fn2)).toBe(fn2));
});
