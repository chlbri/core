import freeze from '#core/features/objects/castings/freeze/all';
import readonly from '#core/features/objects/castings/readonly/all';

describe('#01 => freeze all alias', () => {
  test('#01 => matches the readonly aggregate', () => expect(freeze).toBe(readonly));

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(freeze({ a: 1 }))).toBe(true));
});
