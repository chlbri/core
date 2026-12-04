import * as _typings from '@bemedev/core/lib/globals/typings';

const omit = _typings.objects.omit.const;

describe('#01 => typings omit const aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes a literal key', () =>
      expectTypeOf(omit({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ readonly b: 2 }>());

    test('#02 => keeps a literal copy without keys', () =>
      expectTypeOf(omit({ a: 1 } as const)).toEqualTypeOf<{ readonly a: 1 }>());
  });

  describe('#02 => is', () => {
    test('#01 => returns a boolean', () =>
      expectTypeOf(omit.is({ a: 1 }, 'a')<{}>({})).toEqualTypeOf<true>());

    test('#02 => returns a boolean without keys', () =>
      expectTypeOf(omit.is({ a: 1 })<{ a: 1 }>({ a: 1 })).toEqualTypeOf<true>());
  });
});
