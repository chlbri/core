import * as _castings from '@bemedev/core/lib/globals/castings';

const castings = _castings.common;
const runtime = _castings.common.defaulted;

describe('#01 => castings aggregate', () => {
  test('#01 => is a function', () => expect(typeof castings).toBe('function'));
  test('#02 => call keeps a string', () => expect(castings('a')).toBe('a'));

  test('#03 => call keeps an object reference', () => {
    const value = { a: 1 };
    expect(castings(value)).toBe(value);
  });

  test('#04 => forceCast keeps a value', () =>
    expect(castings.forceCast('a')).toBe('a'));

  test('#05 => dynamic keeps a value', () => expect(castings.dynamic(1)).toBe(1));

  test('#06 => defaulted is the runtime helper', () =>
    expect(castings.defaulted).toBe(runtime));
});

describe('#02 => object casts', () => {
  test('#01 => partial keeps the object', () =>
    expect(castings.partial({ a: 1 })).toEqual({ a: 1 }));

  test('#02 => partial.deep keeps the object', () =>
    expect(castings.partial.deep({ a: { b: 1 } })).toEqual({ a: { b: 1 } }));

  test('#03 => readonly keeps the reference', () => {
    const value = { a: 1 };
    expect(castings.readonly(value)).toBe(value);
  });

  test('#04 => readonly.not keeps the reference', () => {
    const value = { a: 1 } as { readonly a: number };
    expect(castings.readonly.not(value)).toBe(value);
  });

  test('#05 => readonly.deep keeps the reference', () => {
    const value = { a: { b: 1 } };
    expect(castings.readonly.deep(value)).toBe(value);
  });

  test('#06 => readonly.deep.not keeps the reference', () => {
    const value = { a: { b: 1 } } as { readonly a: { readonly b: number } };
    expect(castings.readonly.deep.not(value)).toBe(value);
  });

  test('#07 => required keeps a value', () =>
    expect(castings.required('a')).toBe('a'));

  test('#08 => required.deep keeps the object', () =>
    expect(castings.required.deep({ a: 1 })).toEqual({ a: 1 }));

  test('#09 => clone returns a new object', () => {
    const value = { a: 1 };
    expect(castings.clone(value)).not.toBe(value);
  });
});

describe('#03 => value casts', () => {
  test('#01 => const keeps a string', () => expect(castings.const('a')).toBe('a'));

  test('#02 => identity keeps a string', () =>
    expect(castings.identity('a')).toBe('a'));

  test('#03 => unknown keeps a string', () =>
    expect(castings.unknown('a')).toBe('a'));

  test('#04 => neverify keeps a number', () => expect(castings.neverify(1)).toBe(1));
  test('#05 => any keeps a string', () => expect(castings.any('a')).toBe('a'));

  test('#06 => undefiny keeps a string', () =>
    expect(castings.undefiny('a')).toBe('a'));

  test('#07 => never.forceCast keeps a string', () =>
    expect(castings.never.forceCast('a')).toBe('a'));

  test('#08 => null keeps null', () => expect(castings.null(null)).toBe(null));

  test('#09 => undefined keeps undefined', () =>
    expect(castings.undefined(undefined)).toBeUndefined());
});

describe('#04 => built-in casts', () => {
  const symbolValue = Symbol('a');
  const dateValue = new Date('2020-01-01');

  test('#01 => date keeps the reference', () =>
    expect(castings.date(dateValue)).toBe(dateValue));

  test('#02 => date.is accepts a Date', () =>
    expect(castings.date.is(dateValue)).toBe(true));

  test('#03 => date.is rejects a string', () =>
    expect(castings.date.is('a')).toBe(false));

  test('#04 => symbol keeps the reference', () =>
    expect(castings.symbol(symbolValue)).toBe(symbolValue));

  test('#05 => symbol.is accepts a symbol', () =>
    expect(castings.symbol.is(symbolValue)).toBe(true));

  test('#06 => symbol.is rejects a string', () =>
    expect(castings.symbol.is('a')).toBe(false));

  test('#07 => primitive keeps a number', () =>
    expect(castings.primitive(1)).toBe(1));

  test('#08 => primitive.is accepts null', () =>
    expect(castings.primitive.is(null)).toBe(true));

  test('#09 => primitive.object keeps an object', () =>
    expect(castings.primitive.object({ a: 1 })).toEqual({ a: 1 }));

  test('#10 => primitive.object.is accepts a nested array', () =>
    expect(castings.primitive.object.is({ a: [1, 'b'] })).toBe(true));
});

describe('#05 => runtime guards', () => {
  test('#01 => is.defined accepts a value', () =>
    expect(castings.is.defined(1)).toBe(true));

  test('#02 => is.defined rejects null', () =>
    expect(castings.is.defined(null)).toBe(false));

  test('#03 => is.null accepts null', () =>
    expect(castings.is.null(null)).toBe(true));

  test('#04 => is.nullish accepts undefined', () =>
    expect(castings.is.nullish(undefined)).toBe(true));

  test('#05 => is.symbol accepts a symbol', () =>
    expect(castings.is.symbol(Symbol('a'))).toBe(true));

  test('#06 => null.is rejects null', () =>
    expect(castings.null.is(null)).toBe(false));

  test('#07 => undefined.is rejects undefined', () =>
    expect(castings.undefined.is(undefined)).toBe(false));

  test('#08 => defaulted keeps a value', () =>
    expect(castings.defaulted<string, string>('a', 'b')).toBe('a'));

  test('#09 => defaulted falls back', () =>
    expect(castings.defaulted(null, 'b')).toBe('b'));

  test('#10 => defaulted.typings falls back', () =>
    expect(castings.defaulted.typings(null, 'b')).toBe('b'));
});
