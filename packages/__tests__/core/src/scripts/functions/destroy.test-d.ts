import { destroy } from '#scripts/functions/destroy';

test('#01 => destroy is a zero-argument function', () =>
  expectTypeOf(destroy).parameters.toEqualTypeOf<[]>());

test('#02 => destroy returns void', () =>
  expectTypeOf<ReturnType<typeof destroy>>().toEqualTypeOf<void>());
