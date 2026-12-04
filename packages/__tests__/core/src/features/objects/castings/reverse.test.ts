import * as _castings from '@bemedev/core/lib/globals/castings';

const reverse = _castings.objects.reverse;

describe('#01 => reverse', () => {
  test('#01 => swaps keys and values', () =>
    expect(reverse({ a: 'x', b: 'y' })).toEqual({ x: 'a', y: 'b' }));

  test('#02 => keeps an empty object', () => expect(reverse({})).toEqual({}));

  test('#03 => stringifies numeric values', () =>
    expect(reverse({ a: 1, b: 2 })).toEqual({ 1: 'a', 2: 'b' }));

  test('#04 => keeps the last key on duplicate values', () =>
    expect(reverse({ a: 'x', b: 'x' })).toEqual({ x: 'b' }));

  test('#05 => does not mutate the source', () => {
    const object = { a: 'x' };
    reverse(object);
    expect(object).toEqual({ a: 'x' });
  });

  test('#06 => returns a new object', () => {
    const object = { a: 'x' };
    expect(reverse(object)).not.toBe(object);
  });
});
