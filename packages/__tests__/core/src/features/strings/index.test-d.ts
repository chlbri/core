import type { JoinString } from '#core/features/strings';
import * as strings from '#core/features/strings';

test('#01 => castings returns a string', () =>
  expectTypeOf(strings.castings('abc')).toEqualTypeOf<string>());

test('#02 => typings returns a string', () =>
  expectTypeOf(strings.typings('abc')).toEqualTypeOf<string>());

test('#03 => DEFAULT_DELIMITER is a string', () =>
  expectTypeOf(strings.CONSTANTS.DEFAULT_DELIMITER).toEqualTypeOf<string>());

test('#04 => JoinString is exported from the index', () =>
  expectTypeOf<JoinString<['a', 'b'], '-'>>().toEqualTypeOf<'a-b'>());
