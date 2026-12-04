import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.numbers;

describe('#01 => typings', () => {
  test('#00 => is a function', () => expect(typeof typings).toBe('function'));

  test('#01 => main call returns undefined', () =>
    expect(typings(1)).toBeUndefined());
});

describe('#02 => forceCast', () => {
  test('#01 => returns undefined', () =>
    expect(typings.forceCast(1)).toBeUndefined());

  test('#02 => returns undefined for a string', () => {
    expect(typings.forceCast('a')).toBeUndefined();
  });
});

describe('#03 => dynamic', () => {
  test('#01 => returns undefined', () => expect(typings.dynamic(1)).toBeUndefined());

  test('#02 => returns undefined for another number', () => {
    expect(typings.dynamic(2)).toBeUndefined();
  });
});

describe('#04 => is', () => {
  test('#01 => returns undefined for a number', () => {
    expect(typings.is(1)).toBeUndefined();
  });

  test('#02 => returns undefined for a string', () => {
    expect(typings.is('a')).toBeUndefined();
  });
});

test('#05 => type is undefined', () => expect(typings.type).toBeUndefined());

describe('#06 => getString', () => {
  test('#01 => returns undefined for an integer', () => {
    expect(typings.getString(42)).toBeUndefined();
  });

  test('#02 => returns undefined for a decimal', () => {
    expect(typings.getString(3.5)).toBeUndefined();
  });
});

describe('#07 => digit', () => {
  test('#01 => is a function', () => expect(typeof typings.digit).toBe('function'));

  test('#02 => main call returns undefined', () => {
    expect(typings.digit(5)).toBeUndefined();
  });

  test('#03 => is returns undefined', () => {
    expect(typings.digit.is(5)).toBeUndefined();
  });
});

describe('#08 => ZERO', () => {
  test('#01 => is a function', () => expect(typeof typings.ZERO).toBe('function'));

  test('#02 => returns undefined', () => {
    expect(typings.ZERO()).toBeUndefined();
  });
});

describe('#09 => ONE', () => {
  test('#01 => is a function', () => expect(typeof typings.ONE).toBe('function'));

  test('#02 => returns undefined', () => {
    expect(typings.ONE()).toBeUndefined();
  });
});

describe('#10 => MINUS_1', () => {
  test('#01 => is a function', () =>
    expect(typeof typings.MINUS_1).toBe('function'));

  test('#02 => returns undefined', () => {
    expect(typings.MINUS_1()).toBeUndefined();
  });
});

describe('#11 => bigint', () => {
  test('#01 => is a function', () => expect(typeof typings.bigint).toBe('function'));

  test('#02 => main call returns undefined', () => {
    expect(typings.bigint(1n)).toBeUndefined();
  });

  test('#03 => is returns undefined', () => {
    expect(typings.bigint.is(1n)).toBeUndefined();
  });
});
