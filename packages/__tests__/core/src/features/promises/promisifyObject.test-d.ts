import type {
  PromisifyMethod,
  PromisifyObject,
} from '#core/features/promises/types';

declare const marker: unique symbol;

describe('#01 => mixed object', () => {
  type Obj = {
    count: number;
    get: (id: string) => number;
    fetch: (id: string) => Promise<string>;
  };
  type Result = PromisifyObject<Obj>;

  test('#01 => keeps the original method', () =>
    expectTypeOf<Result['get']>().toEqualTypeOf<(id: string) => number>());

  test('#02 => adds the async counterpart', () =>
    expectTypeOf<Result['getAsync']>().toEqualTypeOf<
      (id: string) => Promise<number>
    >());

  test('#03 => keeps an already async method', () =>
    expectTypeOf<Result['fetchAsync']>().toEqualTypeOf<
      (id: string) => Promise<string>
    >());

  test('#04 => keeps the plain property', () =>
    expectTypeOf<Result['count']>().toEqualTypeOf<number>());

  test('#05 => drops the plain property async key', () =>
    expectTypeOf<Extract<keyof Result, 'countAsync'>>().toEqualTypeOf<never>());

  test('#06 => equals the intersection', () =>
    expectTypeOf<Result>().toEqualTypeOf<
      Obj & {
        getAsync: (id: string) => Promise<number>;
        fetchAsync: (id: string) => Promise<string>;
      }
    >());
});

describe('#02 => optional method', () => {
  type Obj = { run?: () => void };
  type Result = PromisifyObject<Obj>;

  test('#01 => adds an optional async method', () =>
    expectTypeOf<Result['runAsync']>().toEqualTypeOf<
      (() => Promise<void>) | undefined
    >());

  test('#02 => keeps the optional method', () =>
    expectTypeOf<Result['run']>().toEqualTypeOf<(() => void) | undefined>());
});

describe('#03 => readonly method', () => {
  type Obj = { readonly stop: () => number };
  type Result = PromisifyObject<Obj>;

  test('#01 => keeps the readonly modifier', () =>
    expectTypeOf<Result>().toEqualTypeOf<
      Obj & { readonly stopAsync: () => Promise<number> }
    >());

  test('#02 => resolves the async return', () =>
    expectTypeOf<ReturnType<Result['stopAsync']>>().toEqualTypeOf<
      Promise<number>
    >());
});

describe('#04 => nested object', () => {
  type Obj = { nested: { fn: () => void }; flag: boolean };
  type Result = PromisifyObject<Obj>;

  test('#01 => keeps the nested object', () =>
    expectTypeOf<Result['nested']>().toEqualTypeOf<{ fn: () => void }>());

  test('#02 => adds no nested async key', () =>
    expectTypeOf<Extract<keyof Result, 'nestedAsync'>>().toEqualTypeOf<never>());

  test('#03 => equals the source', () =>
    expectTypeOf<Result>().toEqualTypeOf<Obj & Record<never, never>>());
});

describe('#05 => object without methods', () => {
  type Obj = { a: number; b: string };
  type Result = PromisifyObject<Obj>;

  test('#01 => equals the source', () =>
    expectTypeOf<Result>().toEqualTypeOf<Obj & Record<never, never>>());

  test('#02 => keeps the keys', () =>
    expectTypeOf<keyof Result>().toEqualTypeOf<'a' | 'b'>());
});

describe('#06 => empty object', () => {
  type Result = PromisifyObject<{}>;

  test('#01 => equals an empty object', () =>
    expectTypeOf<Result>().toEqualTypeOf<{}>());

  test('#02 => has no keys', () =>
    expectTypeOf<keyof Result>().toEqualTypeOf<never>());
});

describe('#07 => numeric key', () => {
  type Obj = { 1: () => number; name: string };
  type Result = PromisifyObject<Obj>;

  test('#01 => equals the source', () =>
    expectTypeOf<Result>().toEqualTypeOf<Obj & Record<never, never>>());

  test('#02 => keeps the numeric key', () =>
    expectTypeOf<keyof Result>().toEqualTypeOf<1 | 'name'>());
});

describe('#08 => symbol key', () => {
  type Obj = { [marker]: () => number; name: string };
  type Result = PromisifyObject<Obj>;

  test('#01 => equals the source', () =>
    expectTypeOf<Result>().toEqualTypeOf<Obj & Record<never, never>>());

  test('#02 => keeps the symbol key', () =>
    expectTypeOf<keyof Result>().toEqualTypeOf<typeof marker | 'name'>());
});

describe('#09 => promise-like method', () => {
  type Obj = { load: () => PromiseLike<number> };
  type Result = PromisifyObject<Obj>;

  test('#01 => wraps the return type', () =>
    expectTypeOf<Result['loadAsync']>().toEqualTypeOf<
      () => Promise<PromiseLike<number>>
    >());

  test('#02 => keeps the original method', () =>
    expectTypeOf<Result['load']>().toEqualTypeOf<() => PromiseLike<number>>());
});

describe('#10 => multiple methods', () => {
  type Obj = { a: () => void; b: (x: number) => string; c: () => Promise<boolean> };
  type Result = PromisifyObject<Obj>;

  test('#01 => adds every async key', () =>
    expectTypeOf<keyof Result>().toEqualTypeOf<
      'a' | 'b' | 'c' | 'aAsync' | 'bAsync' | 'cAsync'
    >());

  test('#02 => matches PromisifyMethod', () =>
    expectTypeOf<Result['aAsync']>().toEqualTypeOf<PromisifyMethod<Obj['a']>>());
});

describe('#11 => method returning a union', () => {
  type Obj = { pick: () => number | Promise<string> };
  type Result = PromisifyObject<Obj>;

  test('#01 => keeps the synchronous branch', () =>
    expectTypeOf<
      Extract<Result['pickAsync'], () => Promise<number>>
    >().toEqualTypeOf<() => Promise<number>>());

  test('#02 => keeps the asynchronous branch', () =>
    expectTypeOf<
      Extract<Result['pickAsync'], () => number | Promise<string>>
    >().toEqualTypeOf<(() => Promise<string>) & (() => number | Promise<string>)>());
});
