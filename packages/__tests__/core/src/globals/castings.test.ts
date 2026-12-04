import { castings as arrays } from '#core/features/arrays/castings/all';
import { castings as common } from '#core/features/common/castings/all';
import { castings as numbers } from '#core/features/numbers/castings/all';
import { castings as objects } from '#core/features/objects/castings/all';

describe('#01 => arrays', () => {
  test('#00 => is a function', () => expect(typeof arrays).toBe('function'));
  test('#01 => collects values', () => expect(arrays(1, 2)).toEqual([1, 2]));
  test('#02 => returns an empty array', () => expect(arrays()).toEqual([]));

  test('#03 => forceCast returns the input', () => {
    const value = [1, 2];
    expect(arrays.forceCast(value)).toBe(value);
  });

  test('#04 => dynamic returns the input', () => {
    const value = [1, 2];
    expect(arrays.dynamic(value)).toBe(value);
  });

  test('#05 => type is Array', () => expect(arrays.type).toBe(Array));

  test('#06 => low returns the values', () =>
    expect(arrays.low(1, 2)).toEqual([1, 2]));

  test('#07 => is detects an array', () => expect(arrays.is([1])).toBe(true));
  test('#08 => is rejects a string', () => expect(arrays.is('a')).toBe(false));

  test('#09 => indexes returns the indexes', () =>
    expect(arrays.indexes('a', 'b')).toEqual([0, 1]));

  test('#10 => indexes returns an empty array', () =>
    expect(arrays.indexes()).toEqual([]));

  test('#11 => _length reads the length', () =>
    expect(arrays._length(1, 2, 3)).toBe(3));

  test('#12 => _length.has matches the length', () => {
    expect(arrays._length.has(2)([1, 2])).toBe(true);
  });

  test('#13 => _length.has rejects another length', () => {
    expect(arrays._length.has(2)([1])).toBe(false);
  });

  test('#14 => tuple keeps the values', () =>
    expect(arrays.tuple(1, 2)).toEqual([1, 2]));

  test('#15 => tuple.multiply repeats a value', () => {
    expect(arrays.tuple.multiply('a', 2)).toEqual(['a', 'a']);
  });

  test('#16 => tuple.is detects an array', () =>
    expect(arrays.tuple.is([1])).toBe(true));

  test('#17 => tuple.is rejects a string', () =>
    expect(arrays.tuple.is('a')).toBe(false));

  test('#18 => tuple.permutations returns the permutations', () => {
    expect(arrays.tuple.permutations(1, 2)).toEqual([
      [1, 2],
      [2, 1],
    ]);
  });

  test('#19 => tuple.permutations.strict handles one value', () => {
    expect(arrays.tuple.permutations.strict(1)).toEqual([[1]]);
  });

  test('#20 => reduce unwraps a one-element array', () =>
    expect(arrays.reduce([42])).toBe(42));

  test('#21 => reduce keeps a value', () => expect(arrays.reduce('a')).toBe('a'));
  test('#22 => toArray wraps a value', () => expect(arrays.toArray(1)).toEqual([1]));

  test('#23 => toArray drops undefined', () =>
    expect(arrays.toArray(undefined)).toEqual([]));

  test('#24 => toArray.typed wraps a value', () => {
    expect(arrays.toArray.typed(1)).toEqual([1]);
  });

  test('#25 => reverse reverses the values', () =>
    expect(arrays.reverse(1, 2)).toEqual([2, 1]));

  test('#26 => reverse returns an empty array', () =>
    expect(arrays.reverse()).toEqual([]));

  test('#27 => freeze keeps the values', () =>
    expect(arrays.freeze(1, 2)).toEqual([1, 2]));

  test('#28 => freeze freezes the tuple', () => {
    expect(Object.isFrozen(arrays.freeze(1))).toBe(true);
  });

  test('#29 => extract keeps a value', () =>
    expect(arrays.extract([1, 2], 1)).toEqual([1]));

  test('#30 => exclude removes a value', () =>
    expect(arrays.exclude([1, 2], 1)).toEqual([2]));
});

describe('#02 => common', () => {
  test('#00 => is a function', () => expect(typeof common).toBe('function'));
  test('#01 => returns the value', () => expect(common('x')).toBe('x'));

  test('#02 => forceCast returns the value', () => {
    expect(common.forceCast('a')).toBe('a');
  });

  test('#03 => dynamic returns the value', () => {
    expect(common.dynamic(1)).toBe(1);
  });

  test('#04 => partial returns the same object', () => {
    const value = { a: 1 };
    expect(common.partial(value)).toBe(value);
  });

  test('#05 => partial.deep returns the same object', () => {
    const value = { a: 1 };
    expect(common.partial.deep(value)).toBe(value);
  });

  test('#06 => const keeps a literal', () => expect(common.const('a')).toBe('a'));

  test('#07 => identity returns the value', () =>
    expect(common.identity(1)).toBe(1));

  test('#08 => clone deep clones an object', () => {
    const value = { a: 1 };
    expect(common.clone(value)).not.toBe(value);
  });

  test('#09 => clone keeps the values', () => {
    expect(common.clone({ a: 1 })).toEqual({ a: 1 });
  });

  test('#10 => unknown returns the value', () => {
    expect(common.unknown(1)).toBe(1);
  });

  test('#11 => neverify returns the value', () => {
    expect(common.neverify(1)).toBe(1);
  });

  test('#12 => readonly returns the same object', () => {
    const value = { a: 1 };
    expect(common.readonly(value)).toBe(value);
  });

  test('#13 => readonly.not returns the same object', () => {
    const value = { a: 1 };
    expect(common.readonly.not(value)).toBe(value);
  });

  test('#14 => readonly.deep returns the same object', () => {
    const value = { a: 1 };
    expect(common.readonly.deep(value)).toBe(value);
  });

  test('#15 => readonly.deep.not returns the same object', () => {
    const value = { a: 1 };
    expect(common.readonly.deep.not(value)).toBe(value);
  });

  test('#16 => required returns the same object', () => {
    const value = { a: 1 };
    expect(common.required(value)).toBe(value);
  });

  test('#17 => required.deep returns the same object', () => {
    const value = { a: 1 };
    expect(common.required.deep(value)).toBe(value);
  });

  test('#18 => date returns the same date', () => {
    const value = new Date();
    expect(common.date(value)).toBe(value);
  });

  test('#19 => date.is detects a date', () => {
    expect(common.date.is(new Date())).toBe(true);
  });

  test('#20 => date.is rejects a string', () => {
    expect(common.date.is('a')).toBe(false);
  });

  test('#21 => primitive returns the value', () => {
    expect(common.primitive(1)).toBe(1);
  });

  test('#22 => primitive.is detects a primitive', () => {
    expect(common.primitive.is(null)).toBe(true);
  });

  test('#23 => primitive.object returns the same object', () => {
    const value = { a: 1 };
    expect(common.primitive.object(value)).toBe(value);
  });

  test('#24 => primitive.object.is detects a primitive object', () => {
    expect(common.primitive.object.is({ a: 1 })).toBe(true);
  });

  test('#25 => symbol returns the same symbol', () => {
    const value = Symbol('a');
    expect(common.symbol(value)).toBe(value);
  });

  test('#26 => symbol.is detects a symbol', () => {
    expect(common.symbol.is(Symbol('a'))).toBe(true);
  });

  test('#27 => any returns the value', () => expect(common.any(1)).toBe(1));

  test('#28 => is exposes guards', () => {
    expect(typeof common.is).toBe('object');
  });

  test('#29 => is.defined detects a value', () => {
    expect(common.is.defined(1)).toBe(true);
  });

  test('#30 => is.notDefined accepts a value', () => {
    expect(common.is.notDefined(1)).toBe(true);
  });

  test('#31 => is.notNull rejects null', () => {
    expect(common.is.notNull(null)).toBe(false);
  });

  test('#32 => is.notNullish rejects null', () => {
    expect(common.is.notNullish(null)).toBe(false);
  });

  test('#33 => is.nullish detects null', () => {
    expect(common.is.nullish(null)).toBe(true);
  });

  test('#34 => is.notUndefined rejects undefined', () => {
    expect(common.is.notUndefined(undefined)).toBe(false);
  });

  test('#35 => is.null detects null', () => {
    expect(common.is.null(null)).toBe(true);
  });

  test('#36 => is.undefined detects undefined', () => {
    expect(common.is.undefined(undefined)).toBe(true);
  });

  test('#37 => is.symbol detects a symbol', () => {
    expect(common.is.symbol(Symbol('a'))).toBe(true);
  });

  test('#38 => null returns null', () => expect(common.null(null)).toBe(null));

  test('#39 => undefined returns undefined', () => {
    expect(common.undefined(undefined)).toBeUndefined();
  });

  test('#40 => undefiny returns the value', () => {
    expect(common.undefiny(1)).toBe(1);
  });

  test('#41 => never returns the value', () =>
    expect((common.never as any)(1)).toBe(1));

  test('#42 => never.is detects an Error', () => {
    expect(common.never.is(new Error())).toBe(true);
  });

  test('#43 => defaulted returns the value', () => {
    expect(common.defaulted<number, number>(3, 5)).toBe(3);
  });

  test('#44 => defaulted returns the fallback', () => {
    expect(common.defaulted(undefined, 5)).toBe(5);
  });

  test('#45 => defaulted.runtime returns the fallback', () => {
    expect(common.defaulted.runtime(null, 5)).toBe(5);
  });

  test('#46 => defaulted.typings returns the fallback', () => {
    expect(common.defaulted.typings(null, 5)).toBe(5);
  });

  test('#47 => is.notDefined rejects undefined', () => {
    expect(common.is.notDefined(undefined)).toBe(false);
  });
});

describe('#03 => numbers', () => {
  test('#00 => is a function', () => expect(typeof numbers).toBe('function'));
  test('#01 => returns the number', () => expect(numbers(42)).toBe(42));

  test('#02 => forceCast returns the value', () => {
    expect(numbers.forceCast('a')).toBe('a');
  });

  test('#03 => dynamic returns the value', () => {
    expect(numbers.dynamic(1)).toBe(1);
  });

  test('#04 => is detects a number', () => expect(numbers.is(42)).toBe(true));
  test('#05 => is rejects a string', () => expect(numbers.is('42')).toBe(false));

  test('#06 => getString converts a number', () => {
    expect(numbers.getString(42)).toBe('42');
  });

  test('#07 => digit returns the value', () => {
    expect(numbers.digit()(5)).toBe(5);
  });

  test('#08 => digit.is detects a digit', () => {
    expect(numbers.digit().is(5)).toBe(true);
  });

  test('#09 => digit.is rejects ten', () => {
    expect(numbers.digit().is(10)).toBe(false);
  });

  test('#10 => type is Number', () => expect(numbers.type).toBe(Number));
  test('#11 => type coerces a string', () => expect(numbers.type('42')).toBe(42));
  test('#12 => ZERO is 0', () => expect(numbers.ZERO).toBe(0));
  test('#13 => ONE is 1', () => expect(numbers.ONE).toBe(1));
  test('#14 => MINUS_1 is -1', () => expect(numbers.MINUS_1).toBe(-1));

  test('#15 => bigint returns the value', () => {
    expect(numbers.bigint(1n)).toBe(1n);
  });

  test('#16 => bigint.is detects a bigint', () => {
    expect(numbers.bigint.is(1n)).toBe(true);
  });
});

describe('#04 => objects', () => {
  test('#00 => is a function', () => expect(typeof objects).toBe('function'));

  test('#01 => returns the same object', () => {
    const value = { a: 1 };
    expect(objects(value)).toBe(value);
  });

  test('#02 => forceCast returns the same object', () => {
    const value = { a: 1 };
    expect(objects.forceCast(value)).toBe(value);
  });

  test('#03 => dynamic returns the same object', () => {
    const value = { a: 1 };
    expect(objects.dynamic(value)).toBe(value);
  });

  test('#04 => trueObject returns the same object', () => {
    const value = { a: 1 };
    expect(objects.trueObject(value)).toBe(value);
  });

  test('#05 => trueObject.is detects a plain object', () => {
    expect(objects.trueObject.is({ a: 1 })).toBe(true);
  });

  test('#06 => trueObject.is rejects an array', () => {
    expect(objects.trueObject.is([])).toBe(false);
  });

  test('#07 => type is Object', () => expect(objects.type).toBe(Object));

  test('#08 => keys reads the keys', () =>
    expect(objects.keys({ a: 1, b: 2 })).toEqual(['a', 'b']));

  test('#09 => values reads the values', () =>
    expect(objects.values({ a: 1, b: 2 })).toEqual([1, 2]));

  test('#10 => entries reads the entries', () => {
    expect(objects.entries({ a: 1 })).toEqual([['a', 1]]);
  });

  test('#11 => byKey reads a property', () => {
    expect(objects.byKey({ a: 1 }, 'a')).toBe(1);
  });

  test('#12 => hasKeys accepts present keys', () => {
    expect(objects.hasKeys({ a: 1 }, 'a')).toBe(true);
  });

  test('#13 => hasKeys rejects missing keys', () => {
    expect(objects.hasKeys({ a: 1 }, 'b')).toBe(false);
  });

  test('#14 => omit removes a key', () => {
    expect(objects.omit({ a: 1, b: 2 }, 'a')).toEqual({ b: 2 });
  });

  test('#15 => omit exposes variants', () => {
    expect(typeof objects.omit.deep).toBe('function');
  });

  test('#16 => pick keeps a key', () => {
    expect(objects.pick({ a: 1, b: 2 }, 'a')).toEqual({ a: 1 });
  });

  test('#17 => pick exposes variants', () => {
    expect(typeof objects.pick.deep).toBe('function');
  });

  test('#18 => reverse swaps keys and values', () => {
    expect(objects.reverse({ a: 1, b: 2 })).toEqual({ 1: 'a', 2: 'b' });
  });

  test('#19 => readonly returns the same object', () => {
    const value = { a: 1 };
    expect(objects.readonly(value)).toBe(value);
  });

  test('#20 => readonly exposes variants', () => {
    expect(typeof objects.readonly.not).toBe('function');
  });

  test('#21 => freeze returns an object', () => {
    expect(objects.freeze({ a: 1 })).toEqual({ a: 1 });
  });

  test('#22 => require returns the same object', () => {
    const value = { a: 1 };
    expect(objects.require(value, {})).toBe(value);
  });

  test('#23 => require exposes variants', () => {
    expect(typeof objects.require.is.deep).toBe('function');
  });

  test('#24 => ru returns the same object', () => {
    const value = { a: 1 };
    expect(objects.ru(value)).toBe(value);
  });

  test('#25 => ra returns the same object', () => {
    const value = { a: 1 };
    expect(objects.ra(value)).toBe(value);
  });

  test('#26 => primitive returns the same object', () => {
    const value = { a: 1 };
    expect(objects.primitive(value)).toBe(value);
  });

  test('#27 => primitive.is detects a primitive object', () => {
    expect(objects.primitive.is({ a: 1 })).toBe(true);
  });

  test('#28 => noExtra returns the value', () => {
    expect(objects.noExtra()({ a: 1 })).toEqual({ a: 1 });
  });
});

describe('#05 => strings', () => {
  test('#00 => cannot be instantiated', async () => {
    await expect(import('#core/features/strings/castings/all')).rejects.toThrow(
      TypeError,
    );
  });

  test('#01 => makes the globals barrel fail', async () => {
    await expect(import('#core/globals/castings')).rejects.toThrow(
      /read only property 'length'/,
    );
  });
});
