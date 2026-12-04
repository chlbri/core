import * as _castings from '@bemedev/core/lib/globals/castings';

const require = _castings.objects.require;

describe('#01 => require', () => {
  const object = { a: 1 };
  const out = require(object, { b: 2 });

  test('#00 => returns the same reference', () => expect(out).toBe(object));
  test('#01 => assigns the properties', () => expect(out).toEqual({ a: 1, b: 2 }));
  test('#02 => mutates the source', () => expect(object).toEqual({ a: 1, b: 2 }));

  test('#03 => overrides an existing property', () =>
    expect(require({ a: 1 }, { a: 2 })).toEqual({ a: 2 }));

  test('#04 => keeps the object without properties', () =>
    expect(require({ a: 1 }, {})).toEqual({ a: 1 }));

  test('#05 => assigns multiple properties', () =>
    expect(require({}, { a: 1, b: 2 })).toEqual({ a: 1, b: 2 }));
});
