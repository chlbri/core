import type { Fn } from '#core/features/functions/types';
import dynamic from '#core/features/functions/typings/dynamic';

test('#01 => returns Fn', () =>
  expectTypeOf(dynamic<[number], string>(1, 'a')).toEqualTypeOf<
    Fn<[number], string>
  >());

test('#02 => defaults the return type', () =>
  expectTypeOf(dynamic<[number]>(1, 'a')).toEqualTypeOf<Fn<[number], any>>());
