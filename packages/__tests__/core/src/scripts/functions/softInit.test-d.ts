import { softInit } from '#scripts/functions/softInit';

type InitOptions = { root: string; json: string; path?: string; bin?: string };

test('#01 => softInit accepts partial initialization options', () =>
  expectTypeOf(softInit)
    .parameter(0)
    .toEqualTypeOf<Partial<InitOptions> | undefined>());

test('#02 => softInit returns a boolean', () =>
  expectTypeOf(softInit()).toEqualTypeOf<boolean>());

test('#03 => softInit accepts a root override', () =>
  expectTypeOf(softInit({ root: 'custom' })).toEqualTypeOf<boolean>());

test('#04 => softInit accepts a json override', () =>
  expectTypeOf(softInit({ json: 'custom.json' })).toEqualTypeOf<boolean>());
