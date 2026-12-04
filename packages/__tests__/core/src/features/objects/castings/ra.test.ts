import ra from '#core/features/objects/castings/ra';

describe('#01 => ra', () => {
  test('#01 => returns the same reference', () => {
    const object = { a: 1 };
    expect(ra(object)).toBe(object);
  });

  test('#02 => keeps the values', () => expect(ra({ a: 1 })).toEqual({ a: 1 }));

  test('#03 => forceCast returns the same reference', () => {
    const object = { a: 1 };
    expect(ra.forceCast(object)).toBe(object);
  });

  test('#04 => forceCast casts a primitive', () =>
    expect(ra.forceCast(1) as unknown).toBe(1));

  test('#05 => dynamic returns the same reference', () => {
    const object = { a: 1 };
    expect(ra.dynamic(object)).toBe(object);
  });
});
