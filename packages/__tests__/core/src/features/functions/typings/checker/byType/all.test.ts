import byType from '#core/features/functions/typings/checker/byType/all';

describe('#00 => typings byType all', () => {
  test('#01 => is a function', () => expect(typeof byType).toBe('function'));
  test('#02 => returns undefined', () => expect(byType()).toBeUndefined());
  test('#03 => exposes cast', () => expect(typeof byType.cast).toBe('function'));
  test('#04 => cast returns undefined', () => expect(byType.cast()).toBeUndefined());
});
