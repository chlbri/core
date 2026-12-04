import type { Options } from '#scripts/functions/add';
import { add } from '#scripts/functions/add';
import type { Options as IndexOptions } from '#scripts/functions/index';

test('#01 => Options declares an optional files property', () =>
  expectTypeOf<Options>().toEqualTypeOf<{ files?: string | string[] }>());

test('#02 => add accepts an optional Options argument', () =>
  expectTypeOf(add).parameter(0).toEqualTypeOf<Options | undefined>());

test('#03 => add returns a boolean or void', () =>
  expectTypeOf<ReturnType<typeof add>>().toEqualTypeOf<boolean | void>());

test('#04 => add accepts a single file', () =>
  expectTypeOf(add({ files: 'a' })).toEqualTypeOf<boolean | void>());

test('#05 => add accepts an array of files', () =>
  expectTypeOf(add({ files: ['a', 'b'] })).toEqualTypeOf<boolean | void>());

test('#06 => Options is re-exported from the functions index', () =>
  expectTypeOf<IndexOptions>().toEqualTypeOf<Options>());
