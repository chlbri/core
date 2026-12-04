import forceCast from '#core/features/objects/castings/freeze/forceCast';
import readonlyForceCast from '#core/features/objects/castings/readonly/forceCast';

describe('#01 => freeze forceCast alias', () => {
  test('#01 => matches the readonly forceCast', () =>
    expect(forceCast).toBe(readonlyForceCast));

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(forceCast({ a: 1 }))).toBe(true));
});
