import cast from '#core/features/strings/castings/index';

describe('#01 => cast', () => {
  test('#00 => is a function', () => expect(typeof cast).toBe('function'));

  test('#01 => returns the given string', () => {
    expect(cast('abc')).toBe('abc');
  });

  test('#02 => returns an empty string', () => {
    expect(cast('')).toBe('');
  });
});

describe('#02 => forceCast', () => {
  test('#01 => returns a string unchanged', () => {
    expect(cast.forceCast('abc')).toBe('abc');
  });

  test('#02 => returns a number unchanged', () => {
    expect(cast.forceCast(42)).toBe(42);
  });
});

describe('#03 => dynamic', () => {
  test('#01 => returns the given literal', () => {
    expect(cast.dynamic('abc')).toBe('abc');
  });

  test('#02 => returns an empty string', () => {
    expect(cast.dynamic('')).toBe('');
  });
});
