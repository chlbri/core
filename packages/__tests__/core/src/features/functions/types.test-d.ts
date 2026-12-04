import type {
  CallBackError,
  CallBackResult,
  Callback,
  CbParams,
  Checker,
  Fn,
  FnBasic,
  OnlyFn,
  PartDiff,
  Parts,
  ResultFrom,
  TimeoutPromise,
  TypeFromTimeout,
  TypeFromTimeouts,
  _Requirify,
} from '#core/features/functions/types';
import type { UndefinedHelper } from '#types';

test('#01 => Fn defaults', () =>
  expectTypeOf<Fn>().toEqualTypeOf<(...args: any[]) => any>());

test('#02 => Fn with args', () =>
  expectTypeOf<Fn<[number, string], boolean>>().toEqualTypeOf<
    (a: number, b: string) => boolean
  >());

test('#03 => FnBasic intersects extensions', () =>
  expectTypeOf<FnBasic<Fn<[number], string>, { extra: 1 }>>().toEqualTypeOf<
    ((a: number) => string) & { extra: 1 }
  >());

test('#04 => Checker is a guard or a predicate', () =>
  expectTypeOf<Checker<number>>().toEqualTypeOf<
    ((value: unknown) => value is number) | ((value: unknown) => boolean)
  >());

test('#05 => _Requirify keeps required members', () =>
  expectTypeOf<_Requirify<[1, 2]>>().toEqualTypeOf<[1, 2]>());

test('#06 => _Requirify marks undefined members', () =>
  expectTypeOf<_Requirify<[number, string?]>>().toEqualTypeOf<
    [number, string | UndefinedHelper]
  >());

test('#07 => Parts of a tuple', () =>
  expectTypeOf<Parts<[1, 2, 3]>>().toEqualTypeOf<
    readonly [1, 2, 3] | readonly [1, 2] | readonly [1] | readonly []
  >());

test('#08 => Parts of a readonly tuple', () =>
  expectTypeOf<Parts<readonly [1, 2]>>().toEqualTypeOf<
    readonly [1, 2] | readonly [1] | readonly []
  >());

test('#09 => Parts keeps optional members', () =>
  expectTypeOf<Parts<[1, string?]>>().toEqualTypeOf<
    readonly [] | readonly [1] | readonly [1, (string | undefined)?]
  >());

test('#10 => PartDiff of a prefix', () =>
  expectTypeOf<PartDiff<[1, 2, 3], [1]>>().toEqualTypeOf<readonly [2, 3]>());

test('#11 => PartDiff of a readonly prefix', () =>
  expectTypeOf<PartDiff<readonly [1, 2, 3], readonly [1, 2]>>().toEqualTypeOf<
    readonly [3]
  >());

test('#12 => PartDiff of the full tuple', () =>
  expectTypeOf<PartDiff<[1, 2, 3], [1, 2, 3]>>().toEqualTypeOf<readonly []>());

test('#13 => PartDiff of an empty prefix', () =>
  expectTypeOf<PartDiff<readonly [1, 2, 3], readonly []>>().toEqualTypeOf<
    readonly [1, 2, 3]
  >());

test('#14 => TimeoutPromise shape', () =>
  expectTypeOf<TimeoutPromise<number>>().toEqualTypeOf<{
    (): Promise<number>;
    abort: () => void;
    id: string;
  }>());

test('#15 => TypeFromTimeout extracts the value', () =>
  expectTypeOf<TypeFromTimeout<TimeoutPromise<string>>>().toEqualTypeOf<string>());

test('#16 => TypeFromTimeouts unions the values', () =>
  expectTypeOf<
    TypeFromTimeouts<[TimeoutPromise<number>, TimeoutPromise<string>]>
  >().toEqualTypeOf<number | string>());

test('#17 => CallBackError signature', () =>
  expectTypeOf<CallBackError>().toEqualTypeOf<(err: any) => void>());

test('#18 => CallBackResult signature', () =>
  expectTypeOf<CallBackResult<number>>().toEqualTypeOf<
    (err: any, result: number) => void
  >());

test('#19 => Callback union', () =>
  expectTypeOf<Callback>().toEqualTypeOf<CallBackError | CallBackResult>());

test('#20 => CbParams tuple', () =>
  expectTypeOf<CbParams>().toEqualTypeOf<[...any[], Callback]>());

test('#21 => ResultFrom with a result callback', () =>
  expectTypeOf<
    ResultFrom<[number, string, (err: any, result: boolean) => void]>
  >().toEqualTypeOf<(a: number, b: string) => Promise<boolean>>());

test('#22 => ResultFrom with an error callback', () =>
  expectTypeOf<ResultFrom<[number, (err: any) => void]>>().toEqualTypeOf<
    (a: number) => Promise<void>
  >());

test('#23 => ResultFrom without a callback', () =>
  expectTypeOf<ResultFrom<[number]>>().toEqualTypeOf<never>());

test('#24 => OnlyFn keeps the signature', () =>
  expectTypeOf<OnlyFn<(a: number, b: string) => boolean>>().toEqualTypeOf<
    (a: number, b: string) => boolean
  >());

test('#25 => OnlyFn strips extra properties', () =>
  expectTypeOf<OnlyFn<((a: number) => string) & { extra: 1 }>>().toEqualTypeOf<
    (a: number) => string
  >());
