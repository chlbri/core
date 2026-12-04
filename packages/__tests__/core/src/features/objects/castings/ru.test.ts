import * as _castings from '@bemedev/core/lib/globals/castings';

const ru = _castings.objects.ru;

describe('#01 => ru', () => {
  test('#01 => returns the same reference', () => {
    const object = { a: 1 };
    expect(ru(object)).toBe(object);
  });

  test('#02 => keeps the values', () => expect(ru({ a: 1 })).toEqual({ a: 1 }));

  test('#03 => forceCast returns the same reference', () => {
    const object = { a: 1 };
    expect(ru.forceCast(object)).toBe(object);
  });

  test('#04 => forceCast casts a primitive', () =>
    expect(ru.forceCast(1) as unknown).toBe(1));

  test('#05 => dynamic returns the same reference', () => {
    const object = { a: 1 };
    expect(ru.dynamic(object)).toBe(object);
  });
});
