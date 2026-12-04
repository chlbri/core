import { castFn } from '#utils/castFn';

describe('#01 => castFn', () => {
  test('#00 => is a function', () => expect(typeof castFn).toBe('function'));

  test('#01 => exposes withValues', () =>
    expect(typeof castFn.withValues).toBe('function'));

  test('#02 => returns a builder', () =>
    expect(typeof castFn<number>()).toBe('function'));

  test('#03 => returns a cast function', () =>
    expect(typeof castFn<number>()()).toBe('function'));
});

describe('#02 => cast function', () => {
  const cast = castFn<number>()();

  test('#00 => returns the given number', () => expect(cast(42)).toBe(42));
  test('#01 => returns a negative number', () => expect(cast(-3)).toBe(-3));

  test('#02 => returns the same object', () => {
    const value = { a: 1 };
    expect(cast.forceCast(value)).toBe(value);
  });
});

describe('#03 => forceCast', () => {
  const cast = castFn<number>()();

  test('#00 => returns a number', () => expect(cast.forceCast(42)).toBe(42));

  test('#01 => returns a string untouched', () => {
    expect(cast.forceCast('a')).toBe('a');
  });

  test('#02 => returns the same array', () => {
    const value = [1, 2];
    expect(cast.forceCast(value)).toBe(value);
  });
});

describe('#04 => dynamic', () => {
  const cast = castFn<number>()();

  test('#00 => returns the given number', () => expect(cast.dynamic(7)).toBe(7));

  test('#01 => returns the same object', () => {
    const value = { a: 1 };
    expect(castFn<object>()().dynamic(value)).toBe(value);
  });
});

describe('#05 => extensions', () => {
  const cast = castFn<number>()({
    double: (value: number) => value * 2,
    label: 'x',
  });

  test('#00 => keeps the main behaviour', () => expect(cast(2)).toBe(2));

  test('#01 => attaches the function extension', () =>
    expect(cast.double(2)).toBe(4));

  test('#02 => attaches the value extension', () => expect(cast.label).toBe('x'));
  test('#03 => keeps forceCast', () => expect(cast.forceCast('a')).toBe('a'));
  test('#04 => keeps dynamic', () => expect(cast.dynamic(3)).toBe(3));

  test('#05 => keeps the is extension', () => {
    const guarded = castFn<number>()({ is: (value: unknown) => value === 1 });
    expect(guarded.is(1)).toBe(true);
  });
});

describe('#06 => forced members win', () => {
  test('#00 => ignores an extension forceCast', () => {
    const cast = castFn<number>()({ forceCast: () => 0 });
    expect(cast.forceCast(99)).toBe(99);
  });

  test('#01 => ignores an extension dynamic', () => {
    const cast = castFn<number>()({ dynamic: () => 0 });
    expect(cast.dynamic(7)).toBe(7);
  });
});

describe('#07 => withValues', () => {
  const build = castFn.withValues(1, 2);

  test('#00 => returns a builder', () => expect(typeof build).toBe('function'));

  test('#01 => returns a cast function', () =>
    expect(typeof build()).toBe('function'));

  test('#02 => returns the given value', () => {
    expect(build()(1)).toBe(1);
  });

  test('#03 => accepts the first value', () => {
    expect(build().is(1)).toBe(true);
  });

  test('#04 => accepts the second value', () => {
    expect(build().is(2)).toBe(true);
  });

  test('#05 => rejects another number', () => {
    expect(build().is(3)).toBe(false);
  });

  test('#06 => rejects a numeric string', () => {
    expect(build().is('1')).toBe(false);
  });

  test('#07 => keeps forceCast', () => {
    expect(build().forceCast('a')).toBe('a');
  });

  test('#08 => keeps dynamic', () => {
    expect(build().dynamic(3)).toBe(3);
  });
});

describe('#08 => withValues edge cases', () => {
  test('#00 => accepts nothing without values', () => {
    const cast = castFn.withValues()();
    expect(cast.is(1)).toBe(false);
  });

  test('#01 => handles mixed values', () => {
    const cast = castFn.withValues('a', 1)();
    expect(cast.is('a')).toBe(true);
  });

  test('#02 => handles mixed values for numbers', () => {
    const cast = castFn.withValues('a', 1)();
    expect(cast.is(1)).toBe(true);
  });

  test('#03 => rejects unmatched mixed values', () => {
    const cast = castFn.withValues('a', 1)();
    expect(cast.is(true)).toBe(false);
  });

  test('#04 => uses strict equality for NaN', () => {
    const cast = castFn.withValues(NaN)();
    expect(cast.is(NaN)).toBe(false);
  });

  test('#05 => overrides an extension is', () => {
    const cast = castFn.withValues(1, 2)({ is: () => true });
    expect(cast.is(3)).toBe(false);
  });
});
