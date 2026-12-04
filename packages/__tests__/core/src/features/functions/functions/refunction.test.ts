import { refunction } from '#core/features/functions/functions/refunction';

describe('#00 => refunction', () => {
  const counter = {
    value: 2,
    get() {
      return this.value;
    },
    add(n: number) {
      return this.value + n;
    },
    label(prefix: string, suffix: string) {
      return `${prefix}${this.value}${suffix}`;
    },
  };

  test('#01 => is a function', () => expect(typeof refunction).toBe('function'));

  test('#02 => returns a function', () =>
    expect(typeof refunction(counter, 'get')).toBe('function'));

  test('#03 => returns a new function', () =>
    expect(refunction(counter, 'get')).not.toBe(counter.get));

  test('#04 => binds the method to the object', () =>
    expect(refunction(counter, 'get')()).toBe(2));

  test('#05 => forwards a single argument', () =>
    expect(refunction(counter, 'add')(3)).toBe(5));

  test('#06 => forwards multiple arguments', () =>
    expect(refunction(counter, 'label')('[', ']')).toBe('[2]'));

  describe('#07 => this binding', () => {
    const get = refunction(counter, 'get');
    const add = refunction(counter, 'add');

    test('#01 => ignores another this for get', () =>
      expect(get.call({ value: 99 })).toBe(2));

    test('#02 => ignores another this for add', () =>
      expect(add.call({ value: 99 }, 1)).toBe(3));
  });
});
