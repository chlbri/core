import freeze from '#core/features/objects/castings/freeze/index';
import readonly from '#core/features/objects/castings/readonly/index';

describe('#01 => freeze index alias', () => {
  test('#01 => matches the readonly function', () => expect(freeze).toBe(readonly));

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(freeze({ a: 1 }))).toBe(true));
});
