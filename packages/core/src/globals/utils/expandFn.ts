import type { Equals } from '#features/common/types';
import type { Fn, FnBasic, OnlyFn } from '#features/functions/types';
import type { EmptyO } from '#features/objects/types';

export type GetObject<T extends Fn> = { [K in keyof T]: T[K] };

export type TypedArgs<
  T extends Fn,
  G extends GetObject<T> = GetObject<T>,
  F extends OnlyFn<T> = OnlyFn<T>,
> = Equals<G, EmptyO> extends true ? [main: F] : [main: F, extension: G];

// #region Cooking
type _ExpandFn_F = <const Main extends Fn, const Tr extends object = object>(
  main: Main,
  extensions?: Tr,
) => FnBasic<Main, Tr>;

type _ExpandFnTyped_F = <const T extends Fn>(
  ...args: TypedArgs<T>
) => FnBasic<OnlyFn<T>, GetObject<T>>;

const _expandFn: _ExpandFn_F = (main, extensions) => {
  const out: any = main;
  if (extensions) {
    // Define instead of assign so read-only function properties such as
    // `length` and `name` can be replaced by extension members.
    for (const key of Reflect.ownKeys(extensions)) {
      Object.defineProperty(out, key, {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (extensions as Record<PropertyKey, unknown>)[key],
      });
    }
  }
  return out;
};
// #endregion

export type ExpandFn_F = FnBasic<_ExpandFn_F, { readonly typed: _ExpandFnTyped_F }>;

export const expandFn: ExpandFn_F = _expandFn(_expandFn, {
  typed: _expandFn as _ExpandFnTyped_F,
});
