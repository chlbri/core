import { typeFn } from '#utils/typeFn';

describe('#01 => typeFn', () => {
  test('#00 => is a function', () => expect(typeof typeFn).toBe('function'));

  test('#01 => returns a builder', () =>
    expect(typeof typeFn<number>()).toBe('function'));

  test('#02 => returns a typing function', () =>
    expect(typeof typeFn<number>()()).toBe('function'));
});

describe('#02 => typing function', () => {
  const fn = typeFn<number>()();

  test('#00 => returns undefined for a number', () => expect(fn(1)).toBeUndefined());

  test('#01 => returns undefined without an argument', () =>
    expect(fn()).toBeUndefined());

  test('#02 => returns undefined for a string', () => {
    expect((fn as any)('a')).toBeUndefined();
  });
});

describe('#03 => forceCast', () => {
  const fn = typeFn<number>()();

  test('#00 => returns undefined for a number', () =>
    expect(fn.forceCast(1)).toBeUndefined());

  test('#01 => returns undefined for a string', () =>
    expect(fn.forceCast('a')).toBeUndefined());

  test('#02 => returns undefined without an argument', () =>
    expect(fn.forceCast()).toBeUndefined());
});

describe('#04 => dynamic', () => {
  const fn = typeFn<number>()();

  test('#00 => returns undefined for a number', () =>
    expect(fn.dynamic(1)).toBeUndefined());

  test('#01 => returns undefined without a runtime value', () =>
    expect(fn.dynamic()).toBeUndefined());
});

describe('#05 => is', () => {
  const fn = typeFn<number>()();

  test('#00 => returns undefined for a matching type', () =>
    expect(fn.is(1)).toBeUndefined());

  test('#01 => returns undefined for a non matching type', () =>
    expect(fn.is('a')).toBeUndefined());

  test('#02 => performs no runtime check', () => {
    expect(fn.is({})).toBeUndefined();
  });
});

describe('#06 => type', () => {
  const fn = typeFn<number>()();

  test('#00 => is undefined', () => expect(fn.type).toBeUndefined());

  test('#01 => stays undefined for strings', () => {
    expect(typeFn<string>()().type).toBeUndefined();
  });
});

describe('#07 => extensions', () => {
  const fn = typeFn<number>()({ label: 'x', double: (value: number) => value * 2 });

  test('#00 => attaches a value extension', () => expect(fn.label).toBe('x'));
  test('#01 => attaches a function extension', () => expect(fn.double(2)).toBe(4));
  test('#02 => keeps the main behaviour', () => expect(fn(1)).toBeUndefined());
});

describe('#08 => forced members win', () => {
  const fn = typeFn<number>()({
    forceCast: () => 1,
    dynamic: () => 2,
    is: () => true,
    type: 3,
  });

  test('#00 => forces forceCast', () => expect(fn.forceCast('a')).toBeUndefined());
  test('#01 => forces dynamic', () => expect(fn.dynamic(1)).toBeUndefined());
  test('#02 => forces is', () => expect(fn.is(1)).toBeUndefined());
  test('#03 => forces type', () => expect(fn.type).toBeUndefined());
});
