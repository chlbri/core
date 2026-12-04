import { getCodebase, getFile } from '#scripts/helpers';

test('#01 => getFile exposes the CODEBASE_ANALYSIS property', () =>
  expectTypeOf<ReturnType<typeof getFile>>().toHaveProperty('CODEBASE_ANALYSIS'));

test('#02 => getFile exposes the optional STATS property', () =>
  expectTypeOf<ReturnType<typeof getFile>>().toHaveProperty('STATS'));

test('#03 => getCodebase returns a record keyed by relative path', () =>
  expectTypeOf(getCodebase()).toMatchTypeOf<Record<string, unknown>>());

test('#04 => codebase entries expose a relativePath string', () =>
  expectTypeOf(getCodebase()['key'].relativePath).toEqualTypeOf<string>());
