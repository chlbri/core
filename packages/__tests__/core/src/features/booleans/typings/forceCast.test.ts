import * as _typings from '@bemedev/core/lib/globals/typings';

const forceCast = _typings.booleans.forceCast;

describe('#01 => forceCast', () => {
  test('#01 => is a function', () => expect(typeof forceCast).toBe('function'));

  test('#02 => true returns undefined', () =>
    expect(forceCast<true>(0)).toBeUndefined());

  test('#03 => false returns undefined', () =>
    expect(forceCast<false>('x')).toBeUndefined());

  test('#04 => boolean returns undefined', () =>
    expect(forceCast<boolean>(null)).toBeUndefined());
});
