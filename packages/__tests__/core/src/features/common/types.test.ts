import { UndefinedHelper } from '#core/features/common/types';

describe('#01 => UndefinedHelper', () => {
  test('#01 => is a class constructor', () =>
    expect(typeof UndefinedHelper).toBe('function'));

  test('#02 => carries the sentinel on an instance', () => {
    const instance = new (UndefinedHelper as any)();
    expect(instance.__NO_TYPE__).toBe('@bemedev/addons/NO_TYPE');
  });

  test('#03 => sentinel is a string', () => {
    const instance = new (UndefinedHelper as any)();
    expect(typeof instance.__NO_TYPE__).toBe('string');
  });
});
