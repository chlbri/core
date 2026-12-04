import { partialCall } from '#core/features/functions/functions/partialCall';

const add = (a: number, b: number) => a + b;

test('#01 => returns the tail function', () =>
  expectTypeOf(partialCall(add, 1)).toEqualTypeOf<
    (...tailArgs: readonly [number, number]) => number
  >());

test('#02 => with two head args', () =>
  expectTypeOf(partialCall(add, 1, 2)).toEqualTypeOf<
    (...tailArgs: readonly [number, number]) => number
  >());

test('#03 => with no head args', () =>
  expectTypeOf(partialCall(add)).toEqualTypeOf<
    (...tailArgs: readonly [number, number]) => number
  >());

test('#04 => build returns the tail result', () =>
  expectTypeOf(partialCall.build(add, 1)(2, 3)).toEqualTypeOf<number>());
