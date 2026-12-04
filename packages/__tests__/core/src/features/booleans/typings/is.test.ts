import * as _typings from '@bemedev/core/lib/globals/typings';

const is = _typings.booleans.is;

describe('#01 => is', () => {
  test('#01 => is a function', () => expect(typeof is).toBe('function'));
  test('#02 => true returns undefined', () => expect(is(true)).toBeUndefined());
  test('#03 => false returns undefined', () => expect(is(false)).toBeUndefined());
  test('#04 => 0 returns undefined', () => expect(is(0)).toBeUndefined());
  test('#05 => "x" returns undefined', () => expect(is('x')).toBeUndefined());
  test('#06 => null returns undefined', () => expect(is(null)).toBeUndefined());
});
