import * as _typings from '@bemedev/core/lib/globals/typings';

const type = _typings.booleans.type;

describe('#01 => type', () => {
  test('#01 => is undefined', () => expect(type).toBeUndefined());
  test('#02 => has no runtime type', () => expect(typeof type).toBe('undefined'));
});
