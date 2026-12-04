import * as _castings from '@bemedev/core/lib/globals/castings';

const _false = _castings.booleans.false;

describe('#01 => false', () => {
  test('#01 => keeps false', () => expect(_false(false)).toBe(false));

  describe('#02 => CONST', () => {
    test('#01 => equals false', () => expect(_false.CONST).toBe(false));
    test('#02 => is a boolean', () => expect(typeof _false.CONST).toBe('boolean'));
  });

  describe('#03 => is guard', () => {
    test('#01 => false is false', () => expect(_false.is(false)).toBe(false));
    test('#02 => true is false', () => expect(_false.is(true)).toBe(false));
    test('#03 => "false" is false', () => expect(_false.is('false')).toBe(false));
    test('#04 => 0 is false', () => expect(_false.is(0)).toBe(false));
  });

  describe('#04 => forceCast', () => {
    test('#01 => keeps false', () => expect(_false.forceCast(false)).toBe(false));

    test('#02 => keeps a number', () =>
      expect(_false.forceCast(42) as unknown).toBe(42));

    test('#03 => keeps undefined', () =>
      expect(_false.forceCast(undefined) as unknown).toBe(undefined));
  });

  test('#05 => dynamic keeps false', () =>
    expect(_false.dynamic(false)).toBe(false));
});
