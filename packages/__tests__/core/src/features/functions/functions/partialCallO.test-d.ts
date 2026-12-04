import { partialCallO } from '#core/features/functions/functions/partialCallO';

const greet = ({ name, greeting }: { name: string; greeting: string }) =>
  `${greeting}, ${name}!`;

test('#01 => removes the head keys', () =>
  expectTypeOf(partialCallO(greet, { greeting: 'Hello' })).toEqualTypeOf<
    (remainArgs: { name: string }) => string
  >());

test('#02 => accepts the full object', () =>
  expectTypeOf(partialCallO(greet)).toEqualTypeOf<
    (remainArgs: { name: string; greeting: string }) => string
  >());
