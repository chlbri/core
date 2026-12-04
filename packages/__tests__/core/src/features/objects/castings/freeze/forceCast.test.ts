import * as _castings from '@bemedev/core/lib/globals/castings';

const forceCast = _castings.objects.freeze.forceCast;
const readonlyForceCast = _castings.objects.readonly.forceCast;

describe('#01 => freeze forceCast alias', () => {
  test('#01 => matches the readonly forceCast', () =>
    expect(forceCast).toBe(readonlyForceCast));

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(forceCast({ a: 1 }))).toBe(true));
});
