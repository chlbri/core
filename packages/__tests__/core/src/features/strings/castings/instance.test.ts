import * as _castings from '@bemedev/core/lib/globals/castings';

const instance = _castings.strings.instance;

describe('#01 => instance', () => {
  test('#01 => returns a String wrapper unchanged', () => {
    const value = new String('x');
    expect(instance(value)).toBe(value);
  });

  test('#02 => returns the given wrapper', () => {
    const value = new String('abc');
    expect(instance(value).valueOf()).toBe('abc');
  });
});

describe('#02 => instance.is', () => {
  test('#01 => accepts a String wrapper', () => {
    expect(instance.is(new String('x'))).toBe(true);
  });

  test('#02 => rejects a primitive string', () => {
    expect(instance.is('x')).toBe(false);
  });

  test('#03 => rejects a number', () => expect(instance.is(1)).toBe(false));
});
