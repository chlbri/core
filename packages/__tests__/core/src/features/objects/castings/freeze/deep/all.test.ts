import deep from '#core/features/objects/castings/freeze/deep/all';
import readonlyDeep from '#core/features/objects/castings/readonly/deep/all';

describe('#01 => freeze deep all alias', () => {
  test('#01 => matches the readonly deep aggregate', () =>
    expect(deep).toBe(readonlyDeep));

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(deep({ a: 1 }))).toBe(true));
});
