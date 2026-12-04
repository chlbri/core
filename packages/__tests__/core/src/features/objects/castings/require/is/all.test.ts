import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.objects.require.is;

describe('#01 => require is aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => accepts a defined object', () => expect(is({ a: 1 })).toBe(true));

    test('#02 => rejects an undefined value', () =>
      expect(is({ a: undefined })).toBe(false));
  });

  describe('#02 => deep', () => {
    test('#01 => accepts a nested defined object', () =>
      expect(is.deep({ n: { a: 1 } })).toBe(true));

    test('#02 => rejects a nested undefined', () =>
      expect(is.deep({ n: { a: undefined } })).toBe(false));
  });
});
