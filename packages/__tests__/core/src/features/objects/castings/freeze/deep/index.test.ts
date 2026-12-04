import deep from '#core/features/objects/castings/freeze/deep/index';
import readonlyDeep from '#core/features/objects/castings/readonly/deep/index';

describe('#01 => freeze deep index alias', () => {
  test('#01 => matches the readonly deep function', () =>
    expect(deep).toBe(readonlyDeep));

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(deep({ a: 1 }))).toBe(true));
});
