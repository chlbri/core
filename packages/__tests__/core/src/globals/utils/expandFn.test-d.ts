import type { EmptyO } from '#types';
import type { ExpandFn_F, GetObject, TypedArgs } from '#utils/expandFn';
import { expandFn } from '#utils/expandFn';

const main = (value: number) => value;
const extended = Object.assign(main, { label: 'x' });

describe('#01 => GetObject', () => {
  test('#01 => plain function yields the empty object', () =>
    expectTypeOf<GetObject<typeof main>>().toEqualTypeOf<EmptyO>());

  test('#02 => augmented function yields its members', () =>
    expectTypeOf<GetObject<typeof extended>>().toEqualTypeOf<{ label: string }>());
});

describe('#02 => TypedArgs', () => {
  test('#01 => plain function needs only the main argument', () =>
    expectTypeOf<TypedArgs<typeof main>>().toEqualTypeOf<[main: typeof main]>());

  test('#02 => augmented function adds the extension argument', () =>
    expectTypeOf<TypedArgs<typeof extended>>().toEqualTypeOf<
      [main: typeof main, extension: { label: string }]
    >());
});

describe('#03 => ExpandFn_F', () => {
  test('#01 => expandFn matches the exported type', () =>
    expectTypeOf(expandFn).toEqualTypeOf<ExpandFn_F>());

  test('#02 => expandFn is callable with a main function', () =>
    expectTypeOf(expandFn(main)).toMatchTypeOf<typeof main>());

  test('#03 => expandFn is callable with extensions', () =>
    expectTypeOf(expandFn(main, { label: 'x' })).toMatchTypeOf<typeof main>());
});

describe('#04 => extension types', () => {
  const out = expandFn(main, { label: 'x' });

  test('#01 => keeps the literal label type', () =>
    expectTypeOf(out.label).toEqualTypeOf<'x'>());

  test('#02 => keeps the function call type', () =>
    expectTypeOf(out(1)).toEqualTypeOf<number>());

  test('#03 => stays assignable to the main function', () =>
    expectTypeOf(out).toMatchTypeOf<typeof main>());
});

describe('#05 => typed extension types', () => {
  const out = expandFn.typed<typeof main>(main);

  test('#01 => keeps the function call type', () =>
    expectTypeOf(out(1)).toEqualTypeOf<number>());

  test('#02 => stays assignable to the main function', () =>
    expectTypeOf(out).toMatchTypeOf<typeof main>());
});
