import { arrays, common, numbers, objects, strings } from '#core/globals/typings';

describe('#01 => arrays typings', () => {
  test('#00 => is a function', () => expect(typeof arrays).toBe('function'));
  test('#01 => returns undefined', () => expect(arrays([1, 2])).toBeUndefined());

  test('#02 => forceCast returns undefined', () =>
    expect(arrays.forceCast(1)).toBeUndefined());

  test('#03 => dynamic returns undefined', () =>
    expect(arrays.dynamic([1])).toBeUndefined());

  test('#04 => is returns undefined', () => expect(arrays.is([1])).toBeUndefined());
  test('#05 => type is undefined', () => expect(arrays.type).toBeUndefined());
  test('#06 => low is a function', () => expect(typeof arrays.low).toBe('function'));

  test('#07 => indexes is a function', () =>
    expect(typeof arrays.indexes).toBe('function'));

  test('#08 => indexes.union is a function', () =>
    expect(typeof arrays.indexes.union).toBe('function'));

  test('#09 => _length is a function', () =>
    expect(typeof arrays._length).toBe('function'));

  test('#10 => tuple is a function', () =>
    expect(typeof arrays.tuple).toBe('function'));

  test('#11 => tuple.is is a function', () =>
    expect(typeof arrays.tuple.is).toBe('function'));

  test('#12 => tuple.number is a function', () =>
    expect(typeof arrays.tuple.number).toBe('function'));

  test('#13 => reduce is a function', () =>
    expect(typeof arrays.reduce).toBe('function'));

  test('#14 => reduce.deep is a function', () =>
    expect(typeof arrays.reduce.deep).toBe('function'));

  test('#15 => reverse is a function', () =>
    expect(typeof arrays.reverse).toBe('function'));

  test('#16 => toArray is a function', () =>
    expect(typeof arrays.toArray).toBe('function'));

  test('#17 => freeze is a function', () =>
    expect(typeof arrays.freeze).toBe('function'));

  test('#18 => extract is a function', () =>
    expect(typeof arrays.extract).toBe('function'));

  test('#19 => exclude is a function', () =>
    expect(typeof arrays.exclude).toBe('function'));
});

describe('#02 => common typings', () => {
  test('#00 => is a function', () => expect(typeof common).toBe('function'));
  test('#01 => returns undefined', () => expect(common('x')).toBeUndefined());

  test('#02 => forceCast returns undefined', () =>
    expect(common.forceCast(1)).toBeUndefined());

  test('#03 => dynamic returns undefined', () =>
    expect(common.dynamic(1)).toBeUndefined());

  test('#04 => is returns undefined', () => expect(common.is(1)).toBeUndefined());
  test('#05 => type is undefined', () => expect(common.type).toBeUndefined());

  test('#06 => partial is a function', () =>
    expect(typeof common.partial).toBe('function'));

  test('#07 => partial.deep is a function', () =>
    expect(typeof common.partial.deep).toBe('function'));

  test('#08 => const is a function', () =>
    expect(typeof common.const).toBe('function'));

  test('#09 => identity is a function', () =>
    expect(typeof common.identity).toBe('function'));

  test('#10 => unknown is a function', () =>
    expect(typeof common.unknown).toBe('function'));

  test('#11 => neverify is a function', () =>
    expect(typeof common.neverify).toBe('function'));

  test('#12 => any is a function', () => expect(typeof common.any).toBe('function'));

  test('#13 => required is a function', () =>
    expect(typeof common.required).toBe('function'));

  test('#14 => required.deep is a function', () =>
    expect(typeof common.required.deep).toBe('function'));

  test('#15 => readonly is a function', () =>
    expect(typeof common.readonly).toBe('function'));

  test('#16 => readonly.not is a function', () =>
    expect(typeof common.readonly.not).toBe('function'));

  test('#17 => primitive is a function', () =>
    expect(typeof common.primitive).toBe('function'));

  test('#18 => symbol is a function', () =>
    expect(typeof common.symbol).toBe('function'));

  test('#19 => date is a function', () =>
    expect(typeof common.date).toBe('function'));

  test('#20 => undefiny is a function', () =>
    expect(typeof common.undefiny).toBe('function'));

  test('#21 => extract is a function', () =>
    expect(typeof common.extract).toBe('function'));

  test('#22 => exclude is a function', () =>
    expect(typeof common.exclude).toBe('function'));

  test('#23 => union is a function', () =>
    expect(typeof common.union).toBe('function'));

  test('#24 => null is a function', () =>
    expect(typeof common.null).toBe('function'));

  test('#25 => undefined is a function', () =>
    expect(typeof common.undefined).toBe('function'));

  test('#26 => never is a function', () =>
    expect(typeof common.never).toBe('function'));

  test('#27 => keys is a function', () =>
    expect(typeof common.keys).toBe('function'));

  test('#28 => defaulted is a function', () =>
    expect(typeof common.defaulted).toBe('function'));
});

describe('#03 => numbers typings', () => {
  test('#00 => is a function', () => expect(typeof numbers).toBe('function'));
  test('#01 => returns undefined', () => expect(numbers(1)).toBeUndefined());

  test('#02 => forceCast returns undefined', () =>
    expect(numbers.forceCast(1)).toBeUndefined());

  test('#03 => dynamic returns undefined', () =>
    expect(numbers.dynamic(1)).toBeUndefined());

  test('#04 => is returns undefined', () => expect(numbers.is(1)).toBeUndefined());
  test('#05 => type is undefined', () => expect(numbers.type).toBeUndefined());

  test('#06 => getString is a function', () =>
    expect(typeof numbers.getString).toBe('function'));

  test('#07 => digit is a function', () =>
    expect(typeof numbers.digit).toBe('function'));

  test('#08 => ZERO is a function', () =>
    expect(typeof numbers.ZERO).toBe('function'));

  test('#09 => ONE is a function', () =>
    expect(typeof numbers.ONE).toBe('function'));

  test('#10 => MINUS_1 is a function', () =>
    expect(typeof numbers.MINUS_1).toBe('function'));

  test('#11 => bigint is a function', () =>
    expect(typeof numbers.bigint).toBe('function'));

  test('#12 => ZERO returns undefined', () =>
    expect(numbers.ZERO()).toBeUndefined());

  test('#13 => ONE returns undefined', () => expect(numbers.ONE()).toBeUndefined());

  test('#14 => MINUS_1 returns undefined', () =>
    expect(numbers.MINUS_1()).toBeUndefined());
});

describe('#04 => objects typings', () => {
  test('#00 => is a function', () => expect(typeof objects).toBe('function'));
  test('#01 => returns undefined', () => expect(objects({ a: 1 })).toBeUndefined());

  test('#02 => forceCast returns undefined', () =>
    expect(objects.forceCast(1)).toBeUndefined());

  test('#03 => dynamic returns undefined', () =>
    expect(objects.dynamic({ a: 1 })).toBeUndefined());

  test('#04 => is returns undefined', () => expect(objects.is(1)).toBeUndefined());
  test('#05 => type is undefined', () => expect(objects.type).toBeUndefined());

  test('#06 => trueObject is a function', () =>
    expect(typeof objects.trueObject).toBe('function'));

  test('#07 => keys is a function', () =>
    expect(typeof objects.keys).toBe('function'));

  test('#08 => keys.union is a function', () =>
    expect(typeof objects.keys.union).toBe('function'));

  test('#09 => values is a function', () =>
    expect(typeof objects.values).toBe('function'));

  test('#10 => values.union is a function', () =>
    expect(typeof objects.values.union).toBe('function'));

  test('#11 => entries is a function', () =>
    expect(typeof objects.entries).toBe('function'));

  test('#12 => byKey is a function', () =>
    expect(typeof objects.byKey).toBe('function'));

  test('#13 => keyTypes is a function', () =>
    expect(typeof objects.keyTypes).toBe('function'));

  test('#14 => hasKeys is a function', () =>
    expect(typeof objects.hasKeys).toBe('function'));

  test('#15 => omit is a function', () =>
    expect(typeof objects.omit).toBe('function'));

  test('#16 => pick is a function', () =>
    expect(typeof objects.pick).toBe('function'));

  test('#17 => reverse is a function', () =>
    expect(typeof objects.reverse).toBe('function'));

  test('#18 => readonly is a function', () =>
    expect(typeof objects.readonly).toBe('function'));

  test('#19 => freeze is a function', () =>
    expect(typeof objects.freeze).toBe('function'));

  test('#20 => require is a function', () =>
    expect(typeof objects.require).toBe('function'));

  test('#21 => ru is a function', () => expect(typeof objects.ru).toBe('function'));
  test('#22 => rn is a function', () => expect(typeof objects.rn).toBe('function'));
  test('#23 => ra is a function', () => expect(typeof objects.ra).toBe('function'));

  test('#24 => primitive is a function', () =>
    expect(typeof objects.primitive).toBe('function'));

  test('#25 => noExtra is a function', () =>
    expect(typeof objects.noExtra).toBe('function'));
});

describe('#05 => strings typings', () => {
  test('#00 => is a function', () => expect(typeof strings).toBe('function'));
  test('#01 => returns undefined', () => expect(strings('a')).toBeUndefined());

  test('#02 => forceCast returns undefined', () =>
    expect(strings.forceCast(1)).toBeUndefined());

  test('#03 => dynamic returns undefined', () =>
    expect(strings.dynamic('a')).toBeUndefined());

  test('#04 => is returns undefined', () => expect(strings.is(1)).toBeUndefined());
  test('#05 => type is undefined', () => expect(strings.type).toBeUndefined());

  test('#06 => add is a function', () =>
    expect(typeof strings.add).toBe('function'));

  test('#07 => contains is a function', () =>
    expect(typeof strings.contains).toBe('function'));

  test('#08 => email is a function', () =>
    expect(typeof strings.email).toBe('function'));

  test('#09 => endsWith is a function', () =>
    expect(typeof strings.endsWith).toBe('function'));

  test('#10 => getLength is a function', () =>
    expect(typeof strings.getLength).toBe('function'));

  test('#11 => includes is a function', () =>
    expect(typeof strings.includes).toBe('function'));

  test('#12 => instance is a function', () =>
    expect(typeof strings.instance).toBe('function'));

  test('#13 => join is a function', () =>
    expect(typeof strings.join).toBe('function'));

  test('#14 => letters is a function', () =>
    expect(typeof strings.letters).toBe('function'));

  test('#15 => splitBy is a function', () =>
    expect(typeof strings.splitBy).toBe('function'));

  test('#16 => startsWith is a function', () =>
    expect(typeof strings.startsWith).toBe('function'));

  test('#17 => toLowerCase is a function', () =>
    expect(typeof strings.toLowerCase).toBe('function'));

  test('#18 => toUpperCase is a function', () =>
    expect(typeof strings.toUpperCase).toBe('function'));

  test('#19 => email.type is undefined', () =>
    expect(strings.email.type).toBeUndefined());
});
