import { pickDeep } from '#core/features/objects/utils/pick.deep';

describe('#01 => pickDeep by key', () => {
  test('#01 => keeps the key at the root', () =>
    expect(pickDeep('key', { a: 1, b: 2 }, 'a')).toEqual({ a: 1 }));

  test('#02 => keeps the key at every depth', () =>
    expect(pickDeep('key', { a: 1, nested: { a: 2, b: 3 } }, 'a')).toEqual({
      a: 1,
      nested: { a: 2 },
    }));

  test('#03 => drops a nested branch without match', () =>
    expect(pickDeep('key', { nested: { b: 1 } }, 'a')).toEqual({}));

  test('#04 => keeps a deeply nested match', () =>
    expect(pickDeep('key', { a: { b: { c: 1, d: 2 } } }, 'c')).toEqual({
      a: { b: { c: 1 } },
    }));

  test('#05 => keeps arrays as element values', () =>
    expect(pickDeep('key', { a: [1, 2], b: 3 }, 'a')).toEqual({ a: [1, 2] }));

  test('#06 => returns an empty object for an empty source', () =>
    expect(pickDeep('key', {}, 'a')).toEqual({}));

  test('#07 => does not mutate the source', () => {
    const object = { a: 1, nested: { a: 2 } };
    pickDeep('key', object, 'a');
    expect(object).toEqual({ a: 1, nested: { a: 2 } });
  });
});

describe('#02 => pickDeep by element', () => {
  test('#01 => keeps the value at every depth', () =>
    expect(pickDeep('element', { a: 1, nested: { b: 1, c: 2 } }, 1)).toEqual({
      a: 1,
      nested: { b: 1 },
    }));

  test('#02 => drops a nested branch without match', () =>
    expect(pickDeep('element', { nested: { b: 2 } }, 1)).toEqual({}));

  test('#03 => keeps falsy values when listed', () =>
    expect(pickDeep('element', { a: 0, b: 1 }, 0)).toEqual({ a: 0 }));

  test('#04 => keeps arrays by reference', () => {
    const array = [1];
    expect(pickDeep('element', { a: array }, array).a).toBe(array);
  });

  test('#05 => does not mutate the source', () => {
    const object = { a: 1, nested: { a: 1 } };
    pickDeep('element', object, 1);
    expect(object).toEqual({ a: 1, nested: { a: 1 } });
  });
});
