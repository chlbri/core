import * as _castings from '@bemedev/core/lib/globals/castings';

const rangeAll = _castings.strings.length.range;

test('#01 => exclusive is returns a boolean', () =>
  expectTypeOf(rangeAll.exclusive.is(1, 3, 'ab')).toEqualTypeOf<boolean>());

test('#02 => exclusive strict returns the value', () =>
  expectTypeOf(rangeAll.exclusive.strict(1, 3, 'ab')).toEqualTypeOf<'ab'>());

test('#03 => exclusive low returns the boolean and value', () =>
  expectTypeOf(rangeAll.exclusive.low(1, 3, 'ab')).toEqualTypeOf<{
    bool: boolean;
    value: string;
  }>());

test('#04 => inclusive is returns a boolean', () =>
  expectTypeOf(rangeAll.inclusive.is(2, 2, 'ab')).toEqualTypeOf<boolean>());

test('#05 => inclusive strict returns the value', () =>
  expectTypeOf(rangeAll.inclusive.strict(2, 2, 'ab')).toEqualTypeOf<'ab'>());

test('#06 => inclusive low returns the boolean and value', () =>
  expectTypeOf(rangeAll.inclusive.low(2, 2, 'ab')).toEqualTypeOf<{
    bool: boolean;
    value: string;
  }>());
