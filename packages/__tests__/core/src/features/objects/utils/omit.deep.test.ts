import { omitDeep } from '#core/features/objects/utils/omit.deep';

describe('#01 => omitDeep by key', () => {
  test('#01 => removes the key at the root', () =>
    expect(omitDeep('key', { a: 1, b: 2 }, 'a')).toEqual({ b: 2 }));

  test('#02 => removes the key at every depth', () =>
    expect(omitDeep('key', { a: 1, nested: { a: 2, b: 3 } }, 'a')).toEqual({
      nested: { b: 3 },
    }));

  test('#03 => keeps unrelated nested keys', () =>
    expect(omitDeep('key', { nested: { deep: { a: 1, b: 2 } } }, 'a')).toEqual({
      nested: { deep: { b: 2 } },
    }));

  test('#04 => keeps empty nested objects', () =>
    expect(omitDeep('key', { nested: { a: 1 } }, 'a')).toEqual({ nested: {} }));

  test('#05 => keeps arrays as element values', () =>
    expect(omitDeep('key', { a: [1, 2] }, 'b')).toEqual({ a: [1, 2] }));

  test('#06 => returns an empty object for an empty source', () =>
    expect(omitDeep('key', {}, 'a')).toEqual({}));

  test('#07 => does not mutate the source', () => {
    const object = { a: 1, nested: { a: 2 } };
    omitDeep('key', object, 'a');
    expect(object).toEqual({ a: 1, nested: { a: 2 } });
  });
});

describe('#02 => omitDeep by element', () => {
  test('#01 => removes the value at every depth', () =>
    expect(omitDeep('element', { a: 1, nested: { b: 1, c: 2 } }, 1)).toEqual({
      nested: { c: 2 },
    }));

  test('#02 => keeps non matching values', () =>
    expect(omitDeep('element', { a: 'x', b: 'y' }, 'x')).toEqual({ b: 'y' }));

  test('#03 => drops falsy values', () =>
    expect(omitDeep('element', { a: 0, b: '', c: false, d: null }, 9)).toEqual({}));

  test('#04 => removes a listed falsy value', () =>
    expect(omitDeep('element', { a: 0, b: 1 }, 0)).toEqual({ b: 1 }));

  test('#05 => keeps arrays as element values', () => {
    const array = [1, 2];
    expect(omitDeep('element', { a: array }, 9).a).toBe(array);
  });

  test('#06 => keeps empty nested objects', () =>
    expect(omitDeep('element', { nested: { a: 1 } }, 1)).toEqual({ nested: {} }));

  test('#07 => does not mutate the source', () => {
    const object = { a: 1, nested: { a: 1 } };
    omitDeep('element', object, 1);
    expect(object).toEqual({ a: 1, nested: { a: 1 } });
  });
});
