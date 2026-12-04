import dynamic from '#core/features/objects/castings/freeze/dynamic';
import readonlyDynamic from '#core/features/objects/castings/readonly/dynamic';

describe('#01 => freeze dynamic alias', () => {
  test('#01 => matches the readonly dynamic', () =>
    expect(dynamic).toBe(readonlyDynamic));

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(dynamic({ a: 1 }))).toBe(true));
});
