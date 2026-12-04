import * as _castings from '@bemedev/core/lib/globals/castings';

const maxAll = _castings.strings.length.max;
const maxIndex = _castings.strings.length.max;
const maxIs = _castings.strings.length.max.is;
const maxLow = _castings.strings.length.max.low;
const maxOrEqualAll = _castings.strings.length.max.orEqual;
const maxOrEqualIndex = _castings.strings.length.max.orEqual;
const maxOrEqualIs = _castings.strings.length.max.orEqual.is;
const maxOrEqualLow = _castings.strings.length.max.orEqual.low;
const maxOrEqualStrict = _castings.strings.length.max.orEqual;
const maxStrict = _castings.strings.length.max;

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
