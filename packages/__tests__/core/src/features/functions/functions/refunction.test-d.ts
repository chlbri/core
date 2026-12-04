import { refunction } from '#core/features/functions/functions/refunction';

const counter = {
  value: 2,
  get() {
    return this.value;
  },
  add(n: number) {
    return this.value + n;
  },
};

test('#01 => returns the method type', () =>
  expectTypeOf(refunction(counter, 'get')).toEqualTypeOf<() => number>());

test('#02 => keeps the parameter type', () =>
  expectTypeOf(refunction(counter, 'add')).toEqualTypeOf<(n: number) => number>());
