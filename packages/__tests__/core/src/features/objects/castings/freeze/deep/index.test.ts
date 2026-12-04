import * as _castings from '@bemedev/core/lib/globals/castings';

const deep = _castings.objects.freeze.deep;
const readonlyDeep = _castings.objects.readonly.deep;

describe('#01 => freeze deep index alias', () => {
  test('#01 => matches the readonly deep function', () =>
    expect(deep).toBe(readonlyDeep));

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(deep({ a: 1 }))).toBe(true));
});
