import * as _castings from '@bemedev/core/lib/globals/castings';

const byKey = _castings.objects.byKey;

describe('#01 => byKey', () => {
  const object = { a: 1, b: 'x', c: { d: 2 } };

  test('#01 => reads a number', () => expect(byKey(object, 'a')).toBe(1));
  test('#02 => reads a string', () => expect(byKey(object, 'b')).toBe('x'));
  test('#03 => reads an object', () => expect(byKey(object, 'c')).toEqual({ d: 2 }));
  test('#04 => reads a nested value', () => expect(byKey(object.c, 'd')).toBe(2));

  test('#05 => reads a symbol key', () => {
    const key = Symbol('k');
    expect(byKey({ [key]: 3 }, key)).toBe(3);
  });

  test('#06 => reads a numeric key', () => {
    const record: Record<number, string> = { 1: 'a' };
    expect(byKey(record, 1)).toBe('a');
  });
});
