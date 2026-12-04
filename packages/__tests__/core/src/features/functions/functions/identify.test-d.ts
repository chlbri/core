import { identify } from '#core/features/functions/functions/identify';

test('#01 => no args returns unknown[]', () =>
  expectTypeOf(identify()).toEqualTypeOf<unknown[]>());

test('#02 => object values gain an id', () =>
  expectTypeOf(identify({ a: { x: 1 } })).toEqualTypeOf<
    ({ readonly x: 1 } & { __id: string })[]
  >());

test('#03 => primitive values stay primitive', () =>
  expectTypeOf(identify({ a: 1 })).toEqualTypeOf<1[]>());
