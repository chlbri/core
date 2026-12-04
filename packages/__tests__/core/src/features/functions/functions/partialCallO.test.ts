import { partialCallO } from '#core/features/functions/functions/partialCallO';

describe('#00 => partialCallO', () => {
  const greet = ({ name, greeting }: { name: string; greeting: string }) =>
    `${greeting}, ${name}!`;
  const remain = { name: 'Alice', greeting: 'Yo' };
  const remain2 = { name: 'Zoe', greeting: 'Yo' };

  test('#01 => is a function', () => expect(typeof partialCallO).toBe('function'));

  test('#02 => merges head and remaining args', () =>
    expect(partialCallO(greet, { greeting: 'Hello' })({ name: 'Alice' })).toBe(
      'Hello, Alice!',
    ));

  test('#03 => accepts all arguments at once', () =>
    expect(partialCallO(greet)({ name: 'Bob', greeting: 'Hi' })).toBe('Hi, Bob!'));

  test('#04 => head overrides the remaining greeting', () =>
    expect(partialCallO(greet, { greeting: 'Hello' })(remain)).toBe(
      'Hello, Alice!',
    ));

  test('#05 => remaining name is used', () =>
    expect(partialCallO(greet, { greeting: 'Hello' })(remain2)).toBe('Hello, Zoe!'));

  describe('#06 => low', () => {
    test('#01 => merges head and remaining args', () =>
      expect(partialCallO.low(greet, { greeting: 'Hey' })({ name: 'A' })).toBe(
        'Hey, A!',
      ));

    test('#02 => accepts all arguments at once', () =>
      expect(partialCallO.low(greet)({ name: 'B', greeting: 'Hi' })).toBe('Hi, B!'));
  });

  describe('#07 => typed', () => {
    test('#01 => merges head and remaining args', () =>
      expect(partialCallO.typed(greet, { greeting: 'Hey' })({ name: 'A' })).toBe(
        'Hey, A!',
      ));

    test('#02 => accepts all arguments at once', () =>
      expect(partialCallO.typed(greet)({ name: 'B', greeting: 'Hi' })).toBe(
        'Hi, B!',
      ));
  });
});
