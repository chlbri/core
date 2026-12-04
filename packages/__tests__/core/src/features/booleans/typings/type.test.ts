import type from '#core/features/booleans/typings/type';

describe('#01 => type', () => {
  test('#01 => is undefined', () => expect(type).toBeUndefined());
  test('#02 => has no runtime type', () => expect(typeof type).toBe('undefined'));
});
