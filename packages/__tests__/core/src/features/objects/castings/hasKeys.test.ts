import * as _castings from '@bemedev/core/lib/globals/castings';

const hasKeys = _castings.objects.hasKeys;

describe('#01 => hasKeys', () => {
  test('#01 => accepts every present key', () =>
    expect(hasKeys({ a: 1, b: 2 }, 'a', 'b')).toBe(true));

  test('#02 => rejects a single missing key', () =>
    expect(hasKeys({ a: 1 }, 'a', 'b')).toBe(false));

  test('#03 => accepts no keys', () => expect(hasKeys({ a: 1 })).toBe(true));

  test('#04 => accepts an inherited key', () => {
    const object = Object.create({ inherited: 1 });
    expect(hasKeys(object, 'inherited')).toBe(true);
  });

  test('#05 => accepts an array index', () =>
    expect(hasKeys([1, 2], '0')).toBe(true));

  test('#06 => accepts the array length key', () =>
    expect(hasKeys([1, 2], 'length')).toBe(true));
});
