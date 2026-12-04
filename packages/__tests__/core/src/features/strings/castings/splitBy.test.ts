import * as _castings from '@bemedev/core/lib/globals/castings';

const splitBy = _castings.strings.splitBy;

describe('#01 => splitBy', () => {
  test('#01 => splits on the default dot', () => {
    expect(splitBy('a.b.c')).toEqual(['a', 'b', 'c']);
  });

  test('#02 => splits on a custom separator', () => {
    expect(splitBy('a-b-c', '-')).toEqual(['a', 'b', 'c']);
  });

  test('#03 => returns the single empty part', () => {
    expect(splitBy('')).toEqual(['']);
  });

  test('#04 => keeps a string without separator', () => {
    expect(splitBy('abc')).toEqual(['abc']);
  });

  test('#05 => keeps empty segments', () => {
    expect(splitBy('a..b')).toEqual(['a', '', 'b']);
  });
});
