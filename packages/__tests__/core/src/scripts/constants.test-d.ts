import { BIN, DEFAULT_ROOT, JSON_PATH, PATH } from '#scripts/constants';

test('#01 => DEFAULT_ROOT is typed as string', () =>
  expectTypeOf(DEFAULT_ROOT).toEqualTypeOf<string>());

test('#02 => JSON_PATH is typed as string', () =>
  expectTypeOf(JSON_PATH).toEqualTypeOf<string>());

test('#03 => BIN is typed as string', () =>
  expectTypeOf(BIN).toEqualTypeOf<string>());

test('#04 => PATH is typed as string', () =>
  expectTypeOf(PATH).toEqualTypeOf<string>());
