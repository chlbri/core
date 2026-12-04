import exactAll from '#core/features/strings/castings/length/exact/all';
import exactIndex from '#core/features/strings/castings/length/exact/index';
import exactIs from '#core/features/strings/castings/length/exact/is';
import exactLow from '#core/features/strings/castings/length/exact/low';
import exactStrict from '#core/features/strings/castings/length/exact/strict';

describe('#01 => exact is', () => {
  test('#01 => rejects a matching length', () => {
    expect(exactIs(2, 'ab')).toBe(false);
  });

  test('#02 => rejects a shorter value', () => {
    expect(exactIs(3, 'ab')).toBe(false);
  });

  test('#03 => rejects an empty value', () => expect(exactIs(0, '')).toBe(false));

  test('#04 => attached is rejects a match', () => {
    expect(exactAll.is(2, 'ab')).toBe(false);
  });
});

describe('#02 => exact low', () => {
  test('#01 => returns the boolean and value', () => {
    expect(exactLow(2, 'ab')).toEqual({ bool: false, value: 'ab' });
  });

  test('#02 => returns false for a longer value', () => {
    expect(exactLow(3, 'abc')).toEqual({ bool: false, value: 'abc' });
  });

  test('#03 => attached low returns the object', () => {
    expect(exactAll.low(2, 'ab')).toEqual({ bool: false, value: 'ab' });
  });
});

describe('#03 => exact strict', () => {
  test('#01 => throws on a matching length', () => {
    expect(() => exactStrict(2, 'ab')).toThrow('"ab".length is not equal to 2');
  });

  test('#02 => throws on a different length', () => {
    expect(() => exactStrict(3, 'ab' as never)).toThrow(
      '"ab".length is not equal to 3',
    );
  });

  test('#03 => main throws', () => {
    expect(() => exactAll(2, 'ab')).toThrow('"ab".length is not equal to 2');
  });

  test('#04 => index throws', () => {
    expect(() => exactIndex(2, 'ab')).toThrow('"ab".length is not equal to 2');
  });
});
