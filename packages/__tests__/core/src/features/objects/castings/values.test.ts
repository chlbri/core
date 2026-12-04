import values from '#core/features/objects/castings/values';

describe('#01 => values', () => {
  test('#01 => returns an empty array', () => expect(values({})).toEqual([]));

  test('#02 => lists the values', () =>
    expect(values({ a: 1, b: 2 })).toEqual([1, 2]));

  test('#03 => keeps the insertion order', () =>
    expect(values({ b: 2, a: 1 })).toEqual([2, 1]));

  test('#04 => ignores symbol keys', () => {
    const key = Symbol('k');
    expect(values({ a: 1, [key]: 2 })).toEqual([1]);
  });

  test('#05 => ignores non enumerable keys', () => {
    const object = Object.defineProperty({ a: 1 }, 'b', { value: 2 });
    expect(values(object)).toEqual([1]);
  });

  test('#06 => lists array items', () =>
    expect(values(['a', 'b'])).toEqual(['a', 'b']));
});
