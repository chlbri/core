import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.defaulted;
const runtime = _castings.common.defaulted;

describe('#01 => defaulted index', () => {
  test('#01 => is the runtime helper', () => expect(fn).toBe(runtime));
  test('#02 => keeps a defined value', () =>
    expect(fn<string, string>('a', 'b')).toBe('a'));

  test('#03 => falls back for undefined', () =>
    expect(fn(undefined, 'b')).toBe('b'));

  test('#04 => falls back for null', () => expect(fn(null, 'b')).toBe('b'));
});
