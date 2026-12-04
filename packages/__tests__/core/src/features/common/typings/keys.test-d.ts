import type { Keys } from '#core/features/common/types';
import fn from '#core/features/common/typings/keys';

type Expected = {
  readonly forceCast: (_?: unknown) => Keys;
  readonly dynamic: <U extends Keys>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends Keys ? true : false;
  readonly type: Keys;
} & ((_?: Keys) => Keys);

describe('#01 => typings keys', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields Keys', () => expectTypeOf(fn('a')).toEqualTypeOf<Keys>());

  test('#03 => is accepts a string', () =>
    expectTypeOf(fn.is('a')).toEqualTypeOf<true>());

  test('#04 => is rejects null', () =>
    expectTypeOf(fn.is(null)).toEqualTypeOf<false>());
});
