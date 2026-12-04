import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.functions.is;

describe('#00 => is', () => {
  const guard = is.strict(() => true);

  test('#01 => is a function', () => expect(typeof is).toBe('function'));
  test('#02 => detects a function', () => expect(is(() => 1)).toBe(true));
  test('#03 => rejects an object', () => expect(is({})).toBe(false));
  test('#04 => exposes strict', () => expect(typeof is.strict).toBe('function'));
  test('#05 => strict accepts a function', () => expect(guard(() => 1)).toBe(true));
  test('#06 => strict rejects a non-function', () => expect(guard({})).toBe(false));
});
