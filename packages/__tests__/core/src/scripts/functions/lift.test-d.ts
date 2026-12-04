import { lift } from '#scripts/functions/lift';

type Props = { exceptions: string[] };

type LiftOutput = {
  tokens: string[];
  imports: string[];
  directories: string[];
  files: string[];
};

test('#01 => lift requires the exceptions property', () =>
  expectTypeOf(lift).parameter(0).toEqualTypeOf<Props>());

test('#02 => lift returns the lifted output', () =>
  expectTypeOf(lift({ exceptions: [] })).toEqualTypeOf<LiftOutput>());

test('#03 => lift accepts several exceptions', () =>
  expectTypeOf(lift({ exceptions: ['a', 'b'] })).toEqualTypeOf<LiftOutput>());
