import maxAll from '#core/features/strings/castings/length/max/all';
import maxIndex from '#core/features/strings/castings/length/max/index';
import maxIs from '#core/features/strings/castings/length/max/is';
import maxLow from '#core/features/strings/castings/length/max/low';
import maxOrEqualAll from '#core/features/strings/castings/length/max/orEqual/all';
import maxOrEqualIndex from '#core/features/strings/castings/length/max/orEqual/index';
import maxOrEqualIs from '#core/features/strings/castings/length/max/orEqual/is';
import maxOrEqualLow from '#core/features/strings/castings/length/max/orEqual/low';
import maxOrEqualStrict from '#core/features/strings/castings/length/max/orEqual/strict';
import maxStrict from '#core/features/strings/castings/length/max/strict';

describe('#01 => max is', () => {
  test('#01 => rejects a shorter value', () => {
    expect(maxIs(3, 'ab')).toBe(false);
  });

  test('#02 => rejects a matching value', () => {
    expect(maxIs(2, 'ab')).toBe(false);
  });

  test('#03 => attached is rejects a shorter value', () => {
    expect(maxAll.is(3, 'ab')).toBe(false);
  });
});

describe('#02 => max low', () => {
  test('#01 => returns the boolean and value', () => {
    expect(maxLow(3, 'ab')).toEqual({ bool: false, value: 'ab' });
  });

  test('#02 => attached low returns the object', () => {
    expect(maxAll.low(3, 'ab')).toEqual({ bool: false, value: 'ab' });
  });
});

describe('#03 => max strict', () => {
  test('#01 => throws on a shorter value', () => {
    expect(() => maxStrict(3, 'ab')).toThrow('"ab".length is not less than 3');
  });

  test('#02 => main throws', () => {
    expect(() => maxAll(3, 'ab')).toThrow('"ab".length is not less than 3');
  });

  test('#03 => index throws', () => {
    expect(() => maxIndex(3, 'ab')).toThrow('"ab".length is not less than 3');
  });
});

describe('#04 => maxOrEqual is', () => {
  test('#01 => rejects a matching value', () => {
    expect(maxOrEqualIs(2, 'ab')).toBe(false);
  });

  test('#02 => rejects a shorter value', () => {
    expect(maxOrEqualIs(3, 'ab')).toBe(false);
  });

  test('#03 => attached is rejects a match', () => {
    expect(maxOrEqualAll.is(2, 'ab')).toBe(false);
  });
});

describe('#05 => maxOrEqual low', () => {
  test('#01 => returns the boolean and value', () => {
    expect(maxOrEqualLow(2, 'ab')).toEqual({ bool: false, value: 'ab' });
  });

  test('#02 => attached low returns the object', () => {
    expect(maxOrEqualAll.low(2, 'ab')).toEqual({ bool: false, value: 'ab' });
  });
});

describe('#06 => maxOrEqual strict', () => {
  test('#01 => throws on a matching value', () => {
    expect(() => maxOrEqualStrict(2, 'ab')).toThrow(
      '"ab".length is not less than or equal to 2',
    );
  });

  test('#02 => main throws', () => {
    expect(() => maxOrEqualAll(2, 'ab')).toThrow(
      '"ab".length is not less than or equal to 2',
    );
  });

  test('#03 => index throws', () => {
    expect(() => maxOrEqualIndex(2, 'ab')).toThrow(
      '"ab".length is not less than or equal to 2',
    );
  });
});

describe('#07 => max attached orEqual', () => {
  test('#01 => orEqual.is rejects a match', () => {
    expect(maxAll.orEqual.is(2, 'ab')).toBe(false);
  });

  test('#02 => orEqual.low returns the object', () => {
    expect(maxAll.orEqual.low(2, 'ab')).toEqual({ bool: false, value: 'ab' });
  });
});
