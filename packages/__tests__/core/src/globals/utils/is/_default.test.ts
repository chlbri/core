import { isFn, isInstance, isTypeFn } from '#utils/is/_default';

class Animal {}
class Dog extends Animal {}

describe('#01 => isFn', () => {
  test('#00 => is a function', () => expect(typeof isFn).toBe('function'));

  test('#01 => returns a guard', () =>
    expect(typeof isFn('string')).toBe('function'));

  test('#02 => accepts a string', () => expect(isFn('string')('a')).toBe(true));
  test('#03 => rejects a number', () => expect(isFn('string')(1)).toBe(false));
  test('#04 => accepts a number', () => expect(isFn('number')(1)).toBe(true));
  test('#05 => accepts undefined', () => expect(isFn('undefined')()).toBe(true));

  test('#06 => matches the typeof null case', () =>
    expect(isFn('object')(null)).toBe(true));

  test('#07 => accepts a function', () =>
    expect(isFn('function')(() => 1)).toBe(true));

  test('#08 => rejects a missing string', () =>
    expect(isFn('string')()).toBe(false));

  test('#09 => keeps the check literal', () => {
    expect(isFn('boolean')(true)).toBe(true);
  });
});

describe('#02 => isTypeFn', () => {
  test('#00 => is a function', () => expect(typeof isTypeFn).toBe('function'));

  test('#01 => returns a guard', () =>
    expect(typeof isTypeFn('string')).toBe('function'));

  test('#02 => accepts a string', () => expect(isTypeFn('string')('a')).toBe(true));
  test('#03 => rejects a number', () => expect(isTypeFn('string')(1)).toBe(false));
  test('#04 => accepts a number', () => expect(isTypeFn('number')(1)).toBe(true));
  test('#05 => accepts a bigint', () => expect(isTypeFn('bigint')(1n)).toBe(true));

  test('#06 => accepts a boolean', () =>
    expect(isTypeFn('boolean')(true)).toBe(true));

  test('#07 => accepts undefined', () => expect(isTypeFn('undefined')()).toBe(true));

  test('#08 => rejects null as null', () =>
    expect(isTypeFn('null')(null)).toBe(false));

  test('#09 => matches typeof null as object', () =>
    expect(isTypeFn('object' as never)(null)).toBe(true));

  test('#10 => rejects a missing string', () =>
    expect(isTypeFn('string')()).toBe(false));
});

describe('#03 => isInstance', () => {
  test('#00 => is a function', () => expect(typeof isInstance).toBe('function'));

  test('#01 => returns a guard', () =>
    expect(typeof isInstance(Date)).toBe('function'));

  test('#02 => accepts a Date', () => {
    expect(isInstance(Date)(new Date())).toBe(true);
  });

  test('#03 => rejects a plain object', () => {
    expect(isInstance(Date)({})).toBe(false);
  });

  test('#04 => accepts an array', () => {
    expect(isInstance(Array)([])).toBe(true);
  });

  test('#05 => accepts a class instance', () => {
    expect(isInstance(Animal)(new Animal())).toBe(true);
  });

  test('#06 => accepts a subclass instance', () => {
    expect(isInstance(Animal)(new Dog())).toBe(true);
  });

  test('#07 => rejects another class', () => {
    expect(isInstance(Dog)(new Animal())).toBe(false);
  });

  test('#08 => rejects a primitive', () => {
    expect(isInstance(Number)(1)).toBe(false);
  });

  test('#09 => rejects null', () => {
    expect(isInstance(Object)(null)).toBe(false);
  });

  test('#10 => rejects undefined', () => {
    expect(isInstance(Object)(undefined)).toBe(false);
  });
});
