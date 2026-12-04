import type { Fn } from '@bemedev/core/lib/features/functions/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const dynamic = _typings.functions.dynamic;

test('#01 => returns Fn', () =>
  expectTypeOf(dynamic<[number], string>(1, 'a')).toEqualTypeOf<
    Fn<[number], string>
  >());

test('#02 => defaults the return type', () =>
  expectTypeOf(dynamic<[number]>(1, 'a')).toEqualTypeOf<Fn<[number], any>>());
