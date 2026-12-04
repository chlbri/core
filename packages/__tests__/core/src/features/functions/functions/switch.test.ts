import { switchV, switchValue } from '#core/features/functions/functions/switch';

describe('#00 => switchValue', () => {
  test('#01 => is a function', () => expect(typeof switchValue).toBe('function'));

  test('#02 => object form returns truthy', () =>
    expect(switchValue({ condition: true, truthy: 'yes', falsy: 'no' })).toBe(
      'yes',
    ));

  test('#03 => object form returns falsy', () =>
    expect(switchValue({ condition: false, truthy: 'yes', falsy: 'no' })).toBe(
      'no',
    ));

  test('#04 => object form defaults to falsy', () =>
    expect(switchValue({ truthy: 'yes', falsy: 'no' })).toBe('no'));

  test('#05 => positional form returns truthy', () =>
    expect(switchValue(true, 'yes', 'no')).toBe('yes'));

  test('#06 => positional form returns falsy', () =>
    expect(switchValue(false, 'yes', 'no')).toBe('no'));

  test('#07 => returns a falsy truthy value', () =>
    expect(switchValue({ condition: true, truthy: 0, falsy: 1 })).toBe(0));

  test('#08 => returns a falsy falsy value', () =>
    expect(switchValue({ condition: false, truthy: 1, falsy: 0 })).toBe(0));

  describe('#09 => array', () => {
    test('#01 => returns truthy', () =>
      expect(switchValue.array(true, 'a', 'b')).toBe('a'));

    test('#02 => returns falsy', () =>
      expect(switchValue.array(false, 'a', 'b')).toBe('b'));
  });

  describe('#10 => object', () => {
    test('#01 => returns truthy', () =>
      expect(switchValue.object({ condition: true, truthy: 'a', falsy: 'b' })).toBe(
        'a',
      ));

    test('#02 => returns falsy', () =>
      expect(switchValue.object({ condition: false, truthy: 'a', falsy: 'b' })).toBe(
        'b',
      ));
  });
});

describe('#11 => switchV', () => {
  test('#01 => aliases switchValue', () => expect(switchV).toBe(switchValue));

  test('#02 => selects the truthy value', () =>
    expect(switchV(true, 'a', 'b')).toBe('a'));

  test('#03 => selects the falsy value', () =>
    expect(switchV(false, 'a', 'b')).toBe('b'));
});
