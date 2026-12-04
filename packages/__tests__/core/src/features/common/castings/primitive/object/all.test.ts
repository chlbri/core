import fn from '#core/features/common/castings/primitive/object/all';
import index from '#core/features/common/castings/primitive/object/index';
import is from '#core/features/common/castings/primitive/object/is';

describe('#01 => primitive object all', () => {
  test('#01 => is the index helper', () => expect(fn).toBe(index));
  test('#02 => exposes is', () => expect(fn.is).toBe(is));

  test('#03 => keeps the object reference', () => {
    const value = { a: 1 };
    expect(fn(value)).toBe(value);
  });

  test('#04 => is accepts an object', () => expect(fn.is({ a: 1 })).toBe(true));
  test('#05 => is rejects a function', () => expect(fn.is(() => 1)).toBe(false));
});
