import { identify } from '#core/features/functions/functions/identify';

describe('#00 => identify', () => {
  const primitives = identify({ a: 1, b: 2 });
  const objects = identify({ b: { v: 1 }, a: { v: 2 } });

  test('#01 => returns an empty array without args', () =>
    expect(identify()).toEqual([]));

  test('#02 => returns an empty array for undefined', () =>
    expect(identify(undefined)).toEqual([]));

  test('#03 => returns an empty array for an empty record', () =>
    expect(identify({})).toEqual([]));

  test('#04 => adds the id to a single value', () =>
    expect(identify({ a: { value: 1 } })).toEqual([{ value: 1, __id: 'a' }]));

  test('#05 => spreads primitive values into objects', () =>
    expect(primitives).toEqual([{ __id: 'a' }, { __id: 'b' }]));

  test('#06 => adds ids to every object value', () =>
    expect(objects).toEqual([
      { v: 1, __id: 'b' },
      { v: 2, __id: 'a' },
    ]));

  test('#07 => preserves insertion order', () =>
    expect(objects.map(item => item.__id)).toEqual(['b', 'a']));

  test('#08 => keeps existing properties', () =>
    expect(identify({ a: { x: 1 } })[0]).toEqual({ x: 1, __id: 'a' }));
});
