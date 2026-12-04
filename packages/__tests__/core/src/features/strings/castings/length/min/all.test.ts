import minAll from '#core/features/strings/castings/length/min/all';
import minIndex from '#core/features/strings/castings/length/min/index';
import minIs from '#core/features/strings/castings/length/min/is';
import minLow from '#core/features/strings/castings/length/min/low';
import minOrEqualAll from '#core/features/strings/castings/length/min/orEqual/all';
import minOrEqualIndex from '#core/features/strings/castings/length/min/orEqual/index';
import minOrEqualIs from '#core/features/strings/castings/length/min/orEqual/is';
import minOrEqualLow from '#core/features/strings/castings/length/min/orEqual/low';
import minOrEqualStrict from '#core/features/strings/castings/length/min/orEqual/strict';
import minStrict from '#core/features/strings/castings/length/min/strict';

describe('#01 => min is', () => {
  test('#01 => accepts a longer value', () => {
    expect(minIs(1, 'ab')).toBe(true);
  });

  test('#02 => accepts a shorter value', () => {
    expect(minIs(5, 'ab')).toBe(true);
  });

  test('#03 => accepts an empty value', () => {
    expect(minIs(9, '')).toBe(true);
  });

  test('#04 => attached is accepts any value', () => {
    expect(minAll.is(5, 'ab')).toBe(true);
  });
});

describe('#02 => min low', () => {
  test('#01 => returns the boolean and value', () => {
    expect(minLow(2, 'ab')).toEqual({ bool: true, value: 'ab' });
  });

  test('#02 => returns true for a short value', () => {
    expect(minLow(5, 'ab')).toEqual({ bool: true, value: 'ab' });
  });

  test('#03 => attached low returns the object', () => {
    expect(minAll.low(5, 'ab')).toEqual({ bool: true, value: 'ab' });
  });
});

describe('#03 => min strict', () => {
  test('#01 => returns a longer value', () => {
    expect(minStrict(1, 'ab')).toBe('ab');
  });

  test('#02 => main returns the value', () => {
    expect(minAll(2, 'abc')).toBe('abc');
  });

  test('#03 => index returns the value', () => {
    expect(minIndex(1, 'ab')).toBe('ab');
  });
});

describe('#04 => minOrEqual is', () => {
  test('#01 => accepts a matching value', () => {
    expect(minOrEqualIs(2, 'ab')).toBe(true);
  });

  test('#02 => accepts a shorter value', () => {
    expect(minOrEqualIs(5, 'ab')).toBe(true);
  });

  test('#03 => attached is accepts a match', () => {
    expect(minOrEqualAll.is(2, 'ab')).toBe(true);
  });
});

describe('#05 => minOrEqual low', () => {
  test('#01 => returns the boolean and value', () => {
    expect(minOrEqualLow(2, 'ab')).toEqual({ bool: true, value: 'ab' });
  });

  test('#02 => attached low returns the object', () => {
    expect(minOrEqualAll.low(2, 'ab')).toEqual({ bool: true, value: 'ab' });
  });
});

describe('#06 => minOrEqual strict', () => {
  test('#01 => returns a matching value', () => {
    expect(minOrEqualStrict(2, 'ab')).toBe('ab');
  });

  test('#02 => main returns the value', () => {
    expect(minOrEqualAll(2, 'ab')).toBe('ab');
  });

  test('#03 => index returns the value', () => {
    expect(minOrEqualIndex(1, 'ab')).toBe('ab');
  });
});

describe('#07 => min attached orEqual', () => {
  test('#01 => orEqual.is accepts a match', () => {
    expect(minAll.orEqual.is(2, 'ab')).toBe(true);
  });

  test('#02 => orEqual.low returns the object', () => {
    expect(minAll.orEqual.low(2, 'ab')).toEqual({ bool: true, value: 'ab' });
  });
});
