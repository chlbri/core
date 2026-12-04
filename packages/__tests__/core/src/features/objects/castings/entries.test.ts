import * as _castings from '@bemedev/core/lib/globals/castings';

const entries = _castings.objects.entries;

describe('#01 => entries', () => {
  test('#01 => returns an empty array', () => expect(entries({})).toEqual([]));

  test('#02 => returns key value tuples', () =>
    expect(entries({ a: 1, b: 2 })).toEqual([
      ['a', 1],
      ['b', 2],
    ]));

  test('#03 => keeps the insertion order', () =>
    expect(entries({ b: 2, a: 1 })).toEqual([
      ['b', 2],
      ['a', 1],
    ]));

  test('#04 => ignores symbol keys', () => {
    const key = Symbol('k');
    expect(entries({ a: 1, [key]: 2 })).toEqual([['a', 1]]);
  });

  test('#05 => ignores non enumerable keys', () => {
    const object = Object.defineProperty({ a: 1 }, 'b', { value: 2 });
    expect(entries(object)).toEqual([['a', 1]]);
  });

  test('#06 => lists array indexes', () =>
    expect(entries(['a', 'b'])).toEqual([
      ['0', 'a'],
      ['1', 'b'],
    ]));
});
