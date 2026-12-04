import * as _castings from '@bemedev/core/lib/globals/castings';

const not = _castings.objects.freeze.deep.not;
const readonlyDeepNot = _castings.objects.readonly.deep.not;

describe('#01 => freeze deep not alias', () => {
  test('#01 => matches the readonly deep not', () =>
    expect(not).toBe(readonlyDeepNot));

  test('#02 => returns the same reference', () => {
    const object = { a: 1 };
    expect(not(object)).toBe(object);
  });
});
