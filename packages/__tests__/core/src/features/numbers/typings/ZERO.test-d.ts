import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.numbers.ZERO;

test('#01 => returns the literal 0', () => expectTypeOf(fn()).toEqualTypeOf<0>());
