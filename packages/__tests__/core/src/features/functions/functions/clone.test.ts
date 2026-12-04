import { deepClone } from '#core/features/functions/functions/clone';

describe('#00 => deepClone', () => {
  const source = [1, [2, 3]];
  const clone = deepClone(source);
  const obj = { a: 1, nested: { b: 2 } };
  const objClone = deepClone(obj);
  const circular: any = { a: 1 };
  circular.self = circular;
  const circularClone = deepClone(circular);
  const frozen = Object.freeze({ a: 1 });
  const frozenClone = deepClone(frozen);
  const sealed = Object.seal({ a: 1 });
  const sealedClone = deepClone(sealed);
  const value = { a: 1 };
  const cached = { b: 2 };
  const refs = new Map<any, any>([[value, cached]]);
  const fromRefs = deepClone(value, refs);

  test('#01 => returns a number unchanged', () => expect(deepClone(5)).toBe(5));
  test('#02 => returns a string unchanged', () => expect(deepClone('a')).toBe('a'));
  test('#03 => returns null unchanged', () => expect(deepClone(null)).toBe(null));
  test('#04 => clones an array', () => expect(clone).not.toBe(source));
  test('#05 => keeps the array values', () => expect(clone).toEqual(source));
  test('#06 => clones a nested array', () => expect(clone[1]).not.toBe(source[1]));
  test('#07 => clones an object', () => expect(objClone).not.toBe(obj));
  test('#08 => keeps the object values', () => expect(objClone).toEqual(obj));

  test('#09 => clones a nested object', () =>
    expect(objClone.nested).not.toBe(obj.nested));

  test('#10 => mutates the clone', () => {
    objClone.nested.b = 3;
  });

  test('#11 => leaves the original untouched', () => expect(obj.nested.b).toBe(2));

  test('#12 => preserves circular references', () =>
    expect(circularClone.self).toBe(circularClone));

  test('#13 => creates a circular clone', () =>
    expect(circularClone).not.toBe(circular));

  test('#14 => freezes a frozen clone', () =>
    expect(Object.isFrozen(frozenClone)).toBe(true));

  test('#15 => seals a sealed clone', () =>
    expect(Object.isSealed(sealedClone)).toBe(true));

  test('#16 => does not freeze a sealed clone', () =>
    expect(Object.isFrozen(sealedClone)).toBe(false));

  test('#17 => reuses a reference from the map', () =>
    expect(fromRefs).toBe(cached));
});
