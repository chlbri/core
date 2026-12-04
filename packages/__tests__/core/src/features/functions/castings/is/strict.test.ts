import * as _castings from '@bemedev/core/lib/globals/castings';

const strict = _castings.functions.is.strict;

describe('#00 => strict', () => {
  const ok = (fn: any) => fn.ok === true;
  const guard = strict(ok);
  let calls = 0;
  let received: unknown;
  const counting = strict(() => {
    calls++;
    return true;
  });
  const capturing = strict(value => {
    received = value;
    return true;
  });

  test('#01 => returns a function', () => expect(typeof guard).toBe('function'));

  test('#02 => accepts a function passing the predicate', () => {
    const fn = Object.assign(() => 1, { ok: true });
    expect(guard(fn)).toBe(true);
  });

  test('#03 => rejects a function failing the predicate', () =>
    expect(guard(() => 1)).toBe(false));

  test('#04 => rejects a non-function', () => expect(guard({})).toBe(false));

  test('#05 => call on an object', () => {
    counting({});
  });

  test('#06 => predicate is not called for non-functions', () =>
    expect(calls).toBe(0));

  test('#07 => call on a function', () => {
    capturing(() => 1);
  });

  test('#08 => predicate receives the function', () =>
    expect(typeof received).toBe('function'));
});
