import fn from '#core/features/common/castings/defaulted/index';
import runtime from '#core/features/common/castings/defaulted/runtime';

describe('#01 => defaulted index', () => {
  test('#01 => matches the runtime signature', () =>
    expectTypeOf(fn).toEqualTypeOf<typeof runtime>());

  test('#02 => yields NonN of a plain value', () =>
    expectTypeOf(fn('a' as string, 'b')).toEqualTypeOf<string>());

  test('#03 => nullable input yields any', () =>
    expectTypeOf(fn(undefined as string | undefined, 'x')).toEqualTypeOf<any>());
});
