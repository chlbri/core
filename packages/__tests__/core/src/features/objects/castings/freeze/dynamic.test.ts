import * as _castings from '@bemedev/core/lib/globals/castings';

const dynamic = _castings.objects.freeze.dynamic;
const readonlyDynamic = _castings.objects.readonly.dynamic;

describe('#01 => freeze dynamic alias', () => {
  test('#01 => matches the readonly dynamic', () =>
    expect(dynamic).toBe(readonlyDynamic));

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(dynamic({ a: 1 }))).toBe(true));
});
