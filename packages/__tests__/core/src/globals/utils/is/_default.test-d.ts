import { isFn, isInstance, isTypeFn } from '#utils/is/_default';

class Animal {}

const guardString = isFn('string');
const guardNumber = isTypeFn('number');
const guardDate = isInstance(Date);

describe('#01 => isFn types', () => {
  test('#01 => returns a string guard', () =>
    expectTypeOf(guardString).toEqualTypeOf<
      (value?: unknown) => value is 'string'
    >());

  test('#02 => narrows a string union', () => {
    const value: string | number = 'a';
    if (guardString(value)) expectTypeOf(value).toEqualTypeOf<'string'>();
  });

  test('#03 => is callable without an argument', () =>
    expectTypeOf(guardString).toBeCallableWith());
});

describe('#02 => isTypeFn types', () => {
  test('#01 => returns a number guard', () =>
    expectTypeOf(guardNumber).toEqualTypeOf<(value?: unknown) => value is number>());

  test('#02 => narrows a string union', () => {
    const value: string | number = 1;
    if (guardNumber(value)) expectTypeOf(value).toEqualTypeOf<number>();
  });

  test('#03 => narrows undefined', () => {
    const value: string | undefined = undefined;
    if (isTypeFn('undefined')(value)) {
      expectTypeOf(value).toEqualTypeOf<undefined>();
    }
  });
});

describe('#03 => isInstance types', () => {
  test('#01 => returns a constructor guard', () =>
    expectTypeOf(guardDate).toEqualTypeOf<
      (value?: unknown) => value is DateConstructor
    >());

  test('#02 => narrows to the constructor type', () => {
    const value: DateConstructor | string = Date;
    if (guardDate(value)) {
      expectTypeOf(value).toEqualTypeOf<DateConstructor>();
    }
  });

  test('#03 => accepts a custom class', () =>
    expectTypeOf(isInstance(Animal)).toEqualTypeOf<
      (value?: unknown) => value is typeof Animal
    >());
});
