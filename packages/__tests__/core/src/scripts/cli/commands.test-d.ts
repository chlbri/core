import { add } from '#scripts/cli/add';
import { destroy } from '#scripts/cli/destroy';
import { init } from '#scripts/cli/init';
import { lift } from '#scripts/cli/lift';
import { remove } from '#scripts/cli/remove';
import { softInit } from '#scripts/cli/softInit';

test('#01 => add handler receives files', () =>
  expectTypeOf(add.handler).parameter(0).toEqualTypeOf<{ files: string[] }>());

test('#02 => add handler returns boolean or void', () =>
  expectTypeOf<ReturnType<typeof add.handler>>().toEqualTypeOf<boolean | void>());

test('#03 => remove handler receives files', () =>
  expectTypeOf(remove.handler).parameter(0).toEqualTypeOf<{ files: string[] }>());

test('#04 => init handler receives root', () =>
  expectTypeOf(init.handler).parameter(0).toEqualTypeOf<{ root: string }>());

test('#05 => init handler returns boolean', () =>
  expectTypeOf<ReturnType<typeof init.handler>>().toEqualTypeOf<boolean>());

test('#06 => softInit handler receives root', () =>
  expectTypeOf(softInit.handler).parameter(0).toEqualTypeOf<{ root: string }>());

test('#07 => lift handler receives exceptions', () =>
  expectTypeOf(lift.handler).parameter(0).toEqualTypeOf<{ exceptions: string[] }>());

test('#08 => destroy handler receives an empty object', () =>
  expectTypeOf(destroy.handler).parameter(0).toEqualTypeOf<{}>());

test('#09 => destroy handler returns void', () =>
  expectTypeOf<ReturnType<typeof destroy.handler>>().toEqualTypeOf<void>());
