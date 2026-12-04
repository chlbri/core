import rangeAll from '#core/features/strings/castings/length/range/all';
import exclusiveAll from '#core/features/strings/castings/length/range/exclusive/all';
import exclusiveIndex from '#core/features/strings/castings/length/range/exclusive/index';
import exclusiveIs from '#core/features/strings/castings/length/range/exclusive/is';
import exclusiveLow from '#core/features/strings/castings/length/range/exclusive/low';
import exclusiveStrict from '#core/features/strings/castings/length/range/exclusive/strict';
import inclusiveAll from '#core/features/strings/castings/length/range/inclusive/all';
import inclusiveIndex from '#core/features/strings/castings/length/range/inclusive/index';
import inclusiveIs from '#core/features/strings/castings/length/range/inclusive/is';
import inclusiveLow from '#core/features/strings/castings/length/range/inclusive/low';
import inclusiveStrict from '#core/features/strings/castings/length/range/inclusive/strict';

describe('#01 => range object', () => {
  test('#01 => is an object', () => expect(typeof rangeAll).toBe('object'));

  test('#02 => exposes exclusive', () => {
    expect(rangeAll.exclusive).toBe(exclusiveAll);
  });

  test('#03 => exposes inclusive', () => {
    expect(rangeAll.inclusive).toBe(inclusiveAll);
  });
});

describe('#02 => exclusive is', () => {
  test('#01 => rejects an inside value', () => {
    expect(exclusiveIs(1, 3, 'ab')).toBe(false);
  });

  test('#02 => rejects a longer inside value', () => {
    expect(exclusiveIs(1, 4, 'abc')).toBe(false);
  });

  test('#03 => attached is rejects a value', () => {
    expect(exclusiveAll.is(1, 4, 'abc')).toBe(false);
  });
});

describe('#03 => exclusive low', () => {
  test('#01 => returns the boolean and value', () => {
    expect(exclusiveLow(1, 3, 'ab')).toEqual({ bool: false, value: 'ab' });
  });

  test('#02 => attached low returns the object', () => {
    expect(exclusiveAll.low(1, 4, 'abc')).toEqual({ bool: false, value: 'abc' });
  });
});

describe('#04 => exclusive strict', () => {
  test('#01 => throws for an inside value', () => {
    expect(() => exclusiveStrict(1, 4, 'abc')).toThrow(
      '"abc".length is not in range (1, 4)',
    );
  });

  test('#02 => main throws', () => {
    expect(() => exclusiveAll(1, 4, 'abc')).toThrow(
      '"abc".length is not in range (1, 4)',
    );
  });

  test('#03 => index throws', () => {
    expect(() => exclusiveIndex(1, 4, 'abc')).toThrow(
      '"abc".length is not in range (1, 4)',
    );
  });
});

describe('#05 => inclusive is', () => {
  test('#01 => rejects an inside value', () => {
    expect(inclusiveIs(2, 3, 'abc')).toBe(false);
  });

  test('#02 => rejects a matching lower bound', () => {
    expect(inclusiveIs(3, 3, 'abc')).toBe(false);
  });

  test('#03 => attached is rejects a value', () => {
    expect(inclusiveAll.is(2, 3, 'abc')).toBe(false);
  });
});

describe('#06 => inclusive low', () => {
  test('#01 => returns the boolean and value', () => {
    expect(inclusiveLow(2, 3, 'abc')).toEqual({ bool: false, value: 'abc' });
  });

  test('#02 => attached low returns the object', () => {
    expect(inclusiveAll.low(2, 3, 'abc')).toEqual({ bool: false, value: 'abc' });
  });
});

describe('#07 => inclusive strict', () => {
  test('#01 => throws for an inside value', () => {
    expect(() => inclusiveStrict(2, 3, 'abc')).toThrow(
      '"abc".length is not in range [2, 3]',
    );
  });

  test('#02 => main throws', () => {
    expect(() => inclusiveAll(2, 3, 'abc')).toThrow(
      '"abc".length is not in range [2, 3]',
    );
  });

  test('#03 => index throws', () => {
    expect(() => inclusiveIndex(2, 3, 'abc')).toThrow(
      '"abc".length is not in range [2, 3]',
    );
  });
});
