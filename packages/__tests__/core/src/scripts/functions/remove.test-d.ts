import type { Options } from '#scripts/functions/add';
import { remove } from '#scripts/functions/remove';

test('#01 => remove accepts an optional Options argument', () =>
  expectTypeOf(remove).parameter(0).toEqualTypeOf<Options | undefined>());

test('#02 => remove returns a boolean or void', () =>
  expectTypeOf<ReturnType<typeof remove>>().toEqualTypeOf<boolean | void>());

test('#03 => remove accepts a single file', () =>
  expectTypeOf(remove({ files: 'a' })).toEqualTypeOf<boolean | void>());

test('#04 => remove accepts an array of files', () =>
  expectTypeOf(remove({ files: ['a', 'b'] })).toEqualTypeOf<boolean | void>());
