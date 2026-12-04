import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.numbers.ZERO;

test('#01 => is a function', () => expect(typeof fn).toBe('function'));
test('#02 => returns undefined', () => expect(fn()).toBeUndefined());
