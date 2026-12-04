import type { KeyTypes } from '@bemedev/core/lib/globals/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const keyTypes = _typings.objects.keyTypes;

describe('#01 => typings keyTypes', () => {
  const howto = keyTypes();

  test('#01 => yields the key description', () =>
    expectTypeOf(howto({} as KeyTypes)).toEqualTypeOf<KeyTypes>());

  test('#02 => yields the description without a value', () =>
    expectTypeOf(howto()).toEqualTypeOf<KeyTypes>());

  test('#03 => exposes the description type', () =>
    expectTypeOf(howto.type).toEqualTypeOf<KeyTypes>());

  test('#04 => is recognizes a description', () =>
    expectTypeOf(howto.is({} as KeyTypes)).toEqualTypeOf<true>());

  test('#05 => forceCast yields the description', () =>
    expectTypeOf(howto.forceCast(1)).toEqualTypeOf<KeyTypes>());
});
