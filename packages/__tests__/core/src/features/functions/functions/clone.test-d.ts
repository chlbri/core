import type { FormatKey } from '#core/features/functions/functions/clone';
import { deepClone } from '#core/features/functions/functions/clone';

type Obj = { a: number; b: string };

test('#01 => FormatKey maps the keys', () =>
  expectTypeOf<FormatKey<Obj>>().toEqualTypeOf<(key: 'a' | 'b') => string>());

test('#02 => FormatKey defaults to string keys', () =>
  expectTypeOf<FormatKey>().toEqualTypeOf<(key: string) => string>());

test('#03 => deepClone returns the input type', () =>
  expectTypeOf(deepClone<{ a: number }>({ a: 1 })).toEqualTypeOf<{ a: number }>());

test('#04 => deepClone keeps arrays', () =>
  expectTypeOf(deepClone<number[]>([1, 2])).toEqualTypeOf<number[]>());
