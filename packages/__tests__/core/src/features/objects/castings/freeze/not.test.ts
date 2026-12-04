import * as _castings from '@bemedev/core/lib/globals/castings';

const not = _castings.objects.freeze.not;
const readonlyNot = _castings.objects.readonly.not;

describe('#01 => freeze not alias', () => {
  test('#01 => matches the readonly not', () => expect(not).toBe(readonlyNot));

  test('#02 => returns the same reference', () => {
    const object = { a: 1 };
    expect(not(object)).toBe(object);
  });
});
