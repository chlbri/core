import type { PromisifyMethod, PromisifyObject } from '#core/features/promises';

test('#01 => exports PromisifyMethod', () =>
  expectTypeOf<PromisifyMethod<() => number>>().toEqualTypeOf<
    () => Promise<number>
  >());

test('#02 => exports PromisifyObject', () =>
  expectTypeOf<PromisifyObject<{ fn: () => number }>['fnAsync']>().toEqualTypeOf<
    () => Promise<number>
  >());
