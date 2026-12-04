import * as _castings from '@bemedev/core/lib/globals/castings';

const _true = _castings.booleans.true;

describe('#01 => true', () => {
  test('#01 => keeps true', () => expect(_true(true)).toBe(true));

  describe('#02 => CONST', () => {
    test('#01 => equals true', () => expect(_true.CONST).toBe(true));
    test('#02 => is a boolean', () => expect(typeof _true.CONST).toBe('boolean'));
  });

  describe('#03 => is guard', () => {
    test('#01 => true is false', () => expect(_true.is(true)).toBe(false));
    test('#02 => false is false', () => expect(_true.is(false)).toBe(false));
    test('#03 => "true" is false', () => expect(_true.is('true')).toBe(false));
    test('#04 => 1 is false', () => expect(_true.is(1)).toBe(false));
  });

  describe('#04 => forceCast', () => {
    test('#01 => keeps true', () => expect(_true.forceCast(true)).toBe(true));

    test('#02 => keeps a string', () =>
      expect(_true.forceCast('x') as unknown).toBe('x'));

    test('#03 => keeps null', () =>
      expect(_true.forceCast(null) as unknown).toBe(null));
  });

  test('#05 => dynamic keeps true', () => expect(_true.dynamic(true)).toBe(true));
});
