import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.objects.freeze.is;
const readonlyIs = _castings.objects.readonly.is;

describe('#01 => freeze is alias', () => {
  test('#01 => matches the readonly is', () => expect(is).toBe(readonlyIs));

  test('#02 => detects a frozen object', () =>
    expect(is(Object.freeze({}))).toBe(true));
});
