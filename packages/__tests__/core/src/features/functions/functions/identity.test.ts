import { identity } from '#core/features/functions/functions/identity';

describe('#00 => identity', () => {
  const obj = { a: 1 };
  const fn = () => 1;

  test('#01 => returns a primitive', () => expect(identity(5)).toBe(5));
  test('#02 => returns the same object', () => expect(identity(obj)).toBe(obj));
  test('#03 => returns the same function', () => expect(identity(fn)).toBe(fn));
});
