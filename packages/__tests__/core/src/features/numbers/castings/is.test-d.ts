import fn from '#core/features/numbers/castings/is';

test('#01 => returns a boolean', () => expectTypeOf(fn(1)).toEqualTypeOf<boolean>());

test('#02 => narrows an unknown value to number', () => {
  const value: unknown = 1;
  if (fn(value)) expectTypeOf(value).toEqualTypeOf<number>();
});
