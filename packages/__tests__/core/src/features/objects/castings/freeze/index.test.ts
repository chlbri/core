import * as _castings from '@bemedev/core/lib/globals/castings';

const freeze = _castings.objects.freeze;
const readonly = _castings.objects.readonly;

describe('#01 => freeze index alias', () => {
  test('#01 => matches the readonly function', () => expect(freeze).toBe(readonly));

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(freeze({ a: 1 }))).toBe(true));
});
