import * as _castings from '@bemedev/core/lib/globals/castings';

const exactAll = _castings.strings.length.exact;

test('#01 => is returns a boolean', () =>
  expectTypeOf(exactAll.is(2, 'ab')).toEqualTypeOf<boolean>());

test('#02 => is narrows to never', () => {
  const value: string = 'ab';
  if (exactAll.is(2, value)) expectTypeOf(value).toEqualTypeOf<never>();
});

test('#03 => low returns the boolean and value', () =>
  expectTypeOf(exactAll.low(2, 'ab')).toEqualTypeOf<{
    bool: boolean;
    value: string;
  }>());

test('#04 => strict returns the value', () =>
  expectTypeOf(exactAll.strict(2, 'ab')).toEqualTypeOf<'ab'>());

test('#05 => main returns the value', () =>
  expectTypeOf(exactAll(2, 'ab')).toEqualTypeOf<'ab'>());
