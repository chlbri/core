import * as _castings from '@bemedev/core/lib/globals/castings';

const castings = _castings.booleans;

describe('#01 => castings', () => {
  describe('#01 => identity cast', () => {
    test('#01 => keeps true', () => expect(castings(true)).toBe(true));
    test('#02 => keeps false', () => expect(castings(false)).toBe(false));
  });

  describe('#02 => is guard', () => {
    test('#01 => true is true', () => expect(castings.is(true)).toBe(true));
    test('#02 => false is true', () => expect(castings.is(false)).toBe(true));
    test('#03 => 0 is false', () => expect(castings.is(0)).toBe(false));
    test('#04 => 1 is false', () => expect(castings.is(1)).toBe(false));
    test('#05 => "" is false', () => expect(castings.is('')).toBe(false));
    test('#06 => "true" is false', () => expect(castings.is('true')).toBe(false));
    test('#07 => null is false', () => expect(castings.is(null)).toBe(false));

    test('#08 => undefined is false', () =>
      expect(castings.is(undefined)).toBe(false));

    test('#09 => NaN is false', () => expect(castings.is(NaN)).toBe(false));
    test('#10 => [] is false', () => expect(castings.is([])).toBe(false));
    test('#11 => {} is false', () => expect(castings.is({})).toBe(false));
    test('#12 => 1n is false', () => expect(castings.is(1n)).toBe(false));
  });

  describe('#03 => type coercion', () => {
    test('#01 => is Boolean', () => expect(castings.type).toBe(Boolean));
    test('#02 => 0 is false', () => expect(castings.type(0)).toBe(false));
    test('#03 => 1 is true', () => expect(castings.type(1)).toBe(true));
    test('#04 => "" is false', () => expect(castings.type('')).toBe(false));
    test('#05 => "0" is true', () => expect(castings.type('0')).toBe(true));
    test('#06 => null is false', () => expect(castings.type(null)).toBe(false));

    test('#07 => undefined is false', () =>
      expect(castings.type(undefined)).toBe(false));

    test('#08 => NaN is false', () => expect(castings.type(NaN)).toBe(false));
    test('#09 => [] is true', () => expect(castings.type([])).toBe(true));
    test('#10 => {} is true', () => expect(castings.type({})).toBe(true));
    test('#11 => 0n is false', () => expect(castings.type(0n)).toBe(false));
    test('#12 => 1n is true', () => expect(castings.type(1n)).toBe(true));
  });

  describe('#04 => true helper', () => {
    test('#01 => keeps true', () => expect(castings.true(true)).toBe(true));
    test('#02 => CONST is true', () => expect(castings.true.CONST).toBe(true));

    test('#03 => is compares typeof', () =>
      expect(castings.true.is(true)).toBe(false));

    test('#04 => rejects false', () => expect(castings.true.is(false)).toBe(false));

    test('#05 => rejects "true"', () =>
      expect(castings.true.is('true')).toBe(false));

    test('#06 => rejects 1', () => expect(castings.true.is(1)).toBe(false));
  });

  describe('#05 => false helper', () => {
    test('#01 => keeps false', () => expect(castings.false(false)).toBe(false));
    test('#02 => CONST is false', () => expect(castings.false.CONST).toBe(false));

    test('#03 => is compares typeof', () =>
      expect(castings.false.is(false)).toBe(false));

    test('#04 => rejects true', () => expect(castings.false.is(true)).toBe(false));

    test('#05 => rejects "false"', () =>
      expect(castings.false.is('false')).toBe(false));

    test('#06 => rejects 0', () => expect(castings.false.is(0)).toBe(false));
  });

  describe('#06 => forceCast', () => {
    test('#01 => keeps a number', () =>
      expect(castings.forceCast(1) as unknown).toBe(1));

    test('#02 => keeps a string', () =>
      expect(castings.forceCast('x') as unknown).toBe('x'));

    test('#03 => keeps null', () =>
      expect(castings.forceCast(null) as unknown).toBe(null));
  });

  describe('#07 => dynamic', () => {
    test('#01 => keeps true', () => expect(castings.dynamic(true)).toBe(true));
    test('#02 => keeps false', () => expect(castings.dynamic(false)).toBe(false));
  });
});
