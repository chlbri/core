import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers.MINUS_1;

test('#01 => is -1', () => expect(fn).toBe(-1));
test('#02 => is a number', () => expect(typeof fn).toBe('number'));
