import fn from '#core/features/common/castings/partial/all';
import deep from '#core/features/common/castings/partial/deep';
import index from '#core/features/common/castings/partial/index';

describe('#01 => partial all', () => {
  test('#01 => is the index helper', () => expect(fn).toBe(index));
  test('#02 => exposes deep', () => expect(fn.deep).toBe(deep));
  test('#03 => keeps the object', () => expect(fn({ a: 1 })).toEqual({ a: 1 }));

  test('#04 => deep keeps a nested object', () =>
    expect(fn.deep({ a: { b: 1 } })).toEqual({ a: { b: 1 } }));
});
