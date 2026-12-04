import { init } from '#scripts/functions/init';

type InitOptions = { root: string; json: string; path?: string; bin?: string };

test('#01 => init accepts partial initialization options', () =>
  expectTypeOf(init).parameter(0).toEqualTypeOf<Partial<InitOptions> | undefined>());

test('#02 => init returns a boolean', () =>
  expectTypeOf(init()).toEqualTypeOf<boolean>());

test('#03 => init accepts a root override', () =>
  expectTypeOf(init({ root: 'custom' })).toEqualTypeOf<boolean>());

test('#04 => init accepts every override', () =>
  expectTypeOf(
    init({ root: 'custom', json: 'custom.json', path: '#x/*', bin: 'x' }),
  ).toEqualTypeOf<boolean>());
