import * as _castings from '@bemedev/core/lib/globals/castings';

const maxAll = _castings.strings.length.max;

test('#01 => is returns a boolean', () =>
  expectTypeOf(maxAll.is(3, 'ab')).toEqualTypeOf<boolean>());

test('#02 => is keeps the string', () => {
  const value: string = 'ab';
  if (maxAll.is(3, value)) expectTypeOf(value).toEqualTypeOf<string>();
});

test('#03 => low returns the boolean and value', () =>
  expectTypeOf(maxAll.low(3, 'ab')).toEqualTypeOf<{
    bool: boolean;
    value: string;
  }>());

test('#04 => strict returns the value', () =>
  expectTypeOf(maxAll.strict(3, 'ab')).toEqualTypeOf<'ab'>());

test('#05 => orEqual.is returns a boolean', () =>
  expectTypeOf(maxAll.orEqual.is(2, 'ab')).toEqualTypeOf<boolean>());

test('#06 => orEqual.strict returns the value', () =>
  expectTypeOf(maxAll.orEqual.strict(2, 'ab')).toEqualTypeOf<'ab'>());

test('#07 => orEqual.low returns the boolean and value', () =>
  expectTypeOf(maxAll.orEqual.low(2, 'ab')).toEqualTypeOf<{
    bool: boolean;
    value: string;
  }>());
