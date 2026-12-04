import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.numbers.MINUS_1;

test('#01 => returns the literal -1', () => expectTypeOf(fn()).toEqualTypeOf<-1>());
