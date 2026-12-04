import * as _castings from '@bemedev/core/lib/globals/castings';

const keys = _castings.objects.keys;

describe('#01 => keysOf', () => {
  test('#01 => returns an empty array', () => expect(keys({})).toEqual([]));

  test('#02 => lists the own keys', () =>
    expect(keys({ a: 1, b: 2 })).toEqual(['a', 'b']));

  test('#03 => keeps the insertion order', () =>
    expect(keys({ b: 2, a: 1 })).toEqual(['b', 'a']));

  test('#04 => ignores symbol keys', () => {
    const key = Symbol('k');
    expect(keys({ a: 1, [key]: 2 })).toEqual(['a']);
  });

  test('#05 => ignores non enumerable keys', () => {
    const object = Object.defineProperty({ a: 1 }, 'b', { value: 2 });
    expect(keys(object)).toEqual(['a']);
  });

  test('#06 => lists array indexes', () =>
    expect(keys(['a', 'b'])).toEqual(['0', '1']));
});
