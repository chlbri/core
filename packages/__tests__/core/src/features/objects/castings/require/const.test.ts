import * as _castings from '@bemedev/core/lib/globals/castings';

const require = _castings.objects.require.const;

describe('#01 => require const', () => {
  const object: { a?: number } = {};
  const out = require(object, { a: 1 });

  test('#00 => returns the same reference', () => expect(out).toBe(object));
  test('#01 => assigns the optional key', () => expect(out).toEqual({ a: 1 }));
  test('#02 => mutates the source', () => expect(object).toEqual({ a: 1 }));

  test('#03 => keeps literal values', () =>
    expect(require({} as { a?: string }, { a: 'x' })).toEqual({ a: 'x' }));

  test('#04 => overrides an existing value', () =>
    expect(require({ a: 1 } as { a?: number }, { a: 2 })).toEqual({ a: 2 }));
});
