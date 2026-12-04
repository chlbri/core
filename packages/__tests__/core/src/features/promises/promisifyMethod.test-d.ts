import type { PromisifyMethod } from '#core/features/promises/types';

describe('#01 => synchronous function', () => {
  type Fn = (a: number, b: string) => boolean;

  test('#01 => wraps the return type', () =>
    expectTypeOf<PromisifyMethod<Fn>>().toEqualTypeOf<
      | ((a: number, b: string) => Promise<false>)
      | ((a: number, b: string) => Promise<true>)
    >());

  test('#02 => keeps the parameters', () =>
    expectTypeOf<Parameters<PromisifyMethod<Fn>>>().toEqualTypeOf<
      [a: number, b: string]
    >());

  test('#03 => resolves to a Promise', () =>
    expectTypeOf<ReturnType<PromisifyMethod<Fn>>>().toEqualTypeOf<
      Promise<false> | Promise<true>
    >());
});

describe('#02 => zero-parameter function', () => {
  test('#01 => wraps void', () =>
    expectTypeOf<PromisifyMethod<() => void>>().toEqualTypeOf<
      () => Promise<void>
    >());

  test('#02 => wraps a value', () =>
    expectTypeOf<PromisifyMethod<() => number>>().toEqualTypeOf<
      () => Promise<number>
    >());
});

describe('#03 => asynchronous function', () => {
  type Fn = (id: string) => Promise<number>;

  test('#01 => keeps the exact type', () =>
    expectTypeOf<PromisifyMethod<Fn>>().toEqualTypeOf<Fn>());

  test('#02 => keeps the Promise return', () =>
    expectTypeOf<ReturnType<PromisifyMethod<Fn>>>().toEqualTypeOf<
      Promise<number>
    >());

  test('#03 => keeps the parameters', () =>
    expectTypeOf<Parameters<PromisifyMethod<Fn>>>().toEqualTypeOf<[id: string]>());
});

describe('#04 => promise-like return', () => {
  type Fn = () => PromiseLike<string>;

  test('#01 => wraps in a Promise', () =>
    expectTypeOf<PromisifyMethod<Fn>>().toEqualTypeOf<
      () => Promise<PromiseLike<string>>
    >());

  test('#02 => rejects the unchanged signature', () => {
    expectTypeOf<PromisifyMethod<Fn>>().not.toEqualTypeOf<Fn>();
  });

  test('#03 => has no parameters', () =>
    expectTypeOf<Parameters<PromisifyMethod<Fn>>>().toEqualTypeOf<[]>());
});

describe('#05 => non-function types', () => {
  test('#01 => string resolves to never', () =>
    expectTypeOf<PromisifyMethod<string>>().toEqualTypeOf<never>());

  test('#02 => object resolves to never', () =>
    expectTypeOf<PromisifyMethod<{ a: number }>>().toEqualTypeOf<never>());

  test('#03 => number resolves to never', () =>
    expectTypeOf<PromisifyMethod<number>>().toEqualTypeOf<never>());

  test('#04 => unknown resolves to never', () =>
    expectTypeOf<PromisifyMethod<unknown>>().toEqualTypeOf<never>());

  test('#05 => never resolves to never', () =>
    expectTypeOf<PromisifyMethod<never>>().toEqualTypeOf<never>());
});

describe('#06 => optional parameter', () => {
  type Fn = (a: number, b?: string) => void;

  test('#01 => keeps the optional parameter', () =>
    expectTypeOf<PromisifyMethod<Fn>>().toEqualTypeOf<
      (a: number, b?: string) => Promise<void>
    >());

  test('#02 => keeps the parameters tuple', () =>
    expectTypeOf<Parameters<PromisifyMethod<Fn>>>().toEqualTypeOf<
      [a: number, b?: string]
    >());
});

describe('#07 => rest parameter', () => {
  type Fn = (...args: number[]) => string;

  test('#01 => keeps the rest parameter', () =>
    expectTypeOf<PromisifyMethod<Fn>>().toEqualTypeOf<
      (...args: number[]) => Promise<string>
    >());

  test('#02 => keeps the parameters tuple', () =>
    expectTypeOf<Parameters<PromisifyMethod<Fn>>>().toEqualTypeOf<number[]>());
});

describe('#08 => this parameter', () => {
  type Fn = (this: Date, a: number) => boolean;

  test('#01 => drops this from the parameters', () =>
    expectTypeOf<Parameters<PromisifyMethod<Fn>>>().toEqualTypeOf<[a: number]>());

  test('#02 => wraps the return type', () =>
    expectTypeOf<PromisifyMethod<Fn>>().toEqualTypeOf<
      ((a: number) => Promise<false>) | ((a: number) => Promise<true>)
    >());
});

describe('#09 => generic function', () => {
  type Fn = <T>(value: T) => T;

  test('#01 => instantiates to unknown', () =>
    expectTypeOf<PromisifyMethod<Fn>>().toEqualTypeOf<
      (value: unknown) => Promise<unknown>
    >());

  test('#02 => keeps a single parameter', () =>
    expectTypeOf<Parameters<PromisifyMethod<Fn>>>().toEqualTypeOf<
      [value: unknown]
    >());
});

describe('#10 => union with a non-callable', () => {
  type Fn = () => void;
  type Input = Fn | string;

  test('#01 => drops the non-callable branch', () =>
    expectTypeOf<PromisifyMethod<Input>>().toEqualTypeOf<() => Promise<void>>());

  test('#02 => equals the callable branch', () =>
    expectTypeOf<PromisifyMethod<Input>>().toEqualTypeOf<PromisifyMethod<Fn>>());
});

describe('#11 => union of functions', () => {
  type Input = ((a: number) => string) | ((b: boolean) => Date);
  type Result = PromisifyMethod<Input>;

  test('#01 => promisifies every branch', () =>
    expectTypeOf<Result>().toEqualTypeOf<
      ((a: number) => Promise<string>) | ((b: boolean) => Promise<Date>)
    >());

  test('#02 => keeps the number branch', () =>
    expectTypeOf<Extract<Result, (a: number) => Promise<string>>>().toEqualTypeOf<
      (a: number) => Promise<string>
    >());
});

describe('#12 => function returning a union', () => {
  type Fn = () => number | Promise<string>;

  test('#01 => promisifies the plain branch', () =>
    expectTypeOf<
      Extract<PromisifyMethod<Fn>, () => Promise<number>>
    >().toEqualTypeOf<() => Promise<number>>());

  test('#02 => keeps the asynchronous branch', () =>
    expectTypeOf<
      Extract<PromisifyMethod<Fn>, () => number | Promise<string>>
    >().toEqualTypeOf<(() => Promise<string>) & Fn>());
});
