import { mergeIs } from '#utils/is/merge';

describe('#01 => mergeIs', () => {
  test('#00 => is a function', () => expect(typeof mergeIs).toBe('function'));
  test('#01 => exposes type', () => expect(typeof mergeIs.type).toBe('function'));
  test('#02 => returns a guard', () => expect(typeof mergeIs(1)).toBe('function'));
  test('#03 => accepts the first value', () => expect(mergeIs(1, 2)(1)).toBe(true));
  test('#04 => accepts the second value', () => expect(mergeIs(1, 2)(2)).toBe(true));
  test('#05 => rejects another value', () => expect(mergeIs(1, 2)(3)).toBe(false));

  test('#06 => accepts a matching string', () =>
    expect(mergeIs('a', 'b')('a')).toBe(true));

  test('#07 => rejects another string', () =>
    expect(mergeIs('a', 'b')('c')).toBe(false));

  test('#08 => uses strict equality', () => {
    const value = {};
    expect(mergeIs(value)(value)).toBe(true);
  });

  test('#09 => rejects a different object', () => {
    expect(mergeIs({})({})).toBe(false);
  });

  test('#10 => detects undefined', () => {
    expect(mergeIs(undefined)()).toBe(true);
  });

  test('#11 => detects null', () => expect(mergeIs(null)(null)).toBe(true));

  test('#12 => rejects without values', () => {
    const guard = mergeIs();
    expect(guard(1)).toBe(false);
  });

  test('#13 => uses strict equality for NaN', () => {
    expect(mergeIs(NaN)(NaN)).toBe(false);
  });
});

describe('#02 => mergeIs.type', () => {
  test('#00 => accepts a matching string', () =>
    expect(mergeIs.type('string', 'number')('a')).toBe(true));

  test('#01 => accepts a matching number', () =>
    expect(mergeIs.type('string', 'number')(1)).toBe(true));

  test('#02 => rejects a boolean', () =>
    expect(mergeIs.type('string', 'number')(true)).toBe(false));

  test('#03 => rejects null', () =>
    expect(mergeIs.type('string', 'number')(null)).toBe(false));

  test('#04 => detects undefined', () =>
    expect(mergeIs.type('undefined')()).toBe(true));

  test('#05 => rejects without checks', () => {
    const guard = mergeIs.type();
    expect(guard('a')).toBe(false);
  });
});
