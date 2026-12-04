import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers.ONE;

test('#01 => is typed as number', () => expectTypeOf(fn).toEqualTypeOf<number>());
