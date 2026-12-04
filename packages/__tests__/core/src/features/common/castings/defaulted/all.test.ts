import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.defaulted;
const runtime = _castings.common.defaulted;
const typings = _castings.common.defaulted.typings;

describe('#01 => defaulted all', () => {
  test('#01 => is the runtime helper', () => expect(fn).toBe(runtime));

  test('#02 => runtime member is the runtime helper', () =>
    expect(fn.runtime).toBe(runtime));

  test('#03 => typings member is the typings helper', () =>
    expect(fn.typings).toBe(typings));

  test('#04 => keeps a defined value', () =>
    expect(fn<string, string>('a', 'b')).toBe('a'));

  test('#05 => falls back for undefined', () =>
    expect(fn(undefined, 'b')).toBe('b'));

  test('#06 => typings keeps a defined value', () =>
    expect(fn.typings<string, string>('a', 'b')).toBe('a'));

  test('#07 => runtime falls back for null', () =>
    expect(fn.runtime(null, 'b')).toBe('b'));
});
