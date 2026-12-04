import type { Picker } from '#core/features/objects/utils/types';

describe('#01 => Picker', () => {
  test('#01 => equals the union', () =>
    expectTypeOf<Picker>().toEqualTypeOf<'element' | 'key'>());

  test('#02 => accepts a key literal', () =>
    expectTypeOf<'key'>().toMatchTypeOf<Picker>());

  test('#03 => accepts an element literal', () =>
    expectTypeOf<'element'>().toMatchTypeOf<Picker>());
});
