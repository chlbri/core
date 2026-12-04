import { switchValue } from '#core/features/functions/functions/switch';

test('#01 => object form returns T', () =>
  expectTypeOf(
    switchValue({ condition: true, truthy: 'a', falsy: 'b' }),
  ).toEqualTypeOf<string>());

test('#02 => positional form returns T', () =>
  expectTypeOf(switchValue(true, 'a', 'b')).toEqualTypeOf<string>());

test('#03 => array returns T', () =>
  expectTypeOf(switchValue.array(true, 1, 2)).toEqualTypeOf<number>());

test('#04 => object returns T', () =>
  expectTypeOf(
    switchValue.object({ condition: true, truthy: 1, falsy: 2 }),
  ).toEqualTypeOf<number>());
