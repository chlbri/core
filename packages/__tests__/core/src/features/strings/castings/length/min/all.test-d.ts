import * as _castings from '@bemedev/core/lib/globals/castings';

const minAll = _castings.strings.length.min;

test('#01 => is returns a boolean', () =>
  expectTypeOf(minAll.is(1, 'ab')).toEqualTypeOf<boolean>());

test('#02 => is narrows to never', () => {
  const value: string = 'ab';
  if (minAll.is(1, value)) expectTypeOf(value).toEqualTypeOf<never>();
});

test('#03 => low returns the boolean and value', () =>
  expectTypeOf(minAll.low(1, 'ab')).toEqualTypeOf<{
    bool: boolean;
    value: string;
  }>());

test('#04 => strict returns the value', () =>
  expectTypeOf(minAll.strict(1, 'ab')).toEqualTypeOf<'ab'>());

test('#05 => orEqual.is returns a boolean', () =>
  expectTypeOf(minAll.orEqual.is(2, 'ab')).toEqualTypeOf<boolean>());

test('#06 => orEqual.strict returns the value', () =>
  expectTypeOf(minAll.orEqual.strict(2, 'ab')).toEqualTypeOf<'ab'>());

test('#07 => orEqual.low returns the boolean and value', () =>
  expectTypeOf(minAll.orEqual.low(2, 'ab')).toEqualTypeOf<{
    bool: boolean;
    value: string;
  }>());
