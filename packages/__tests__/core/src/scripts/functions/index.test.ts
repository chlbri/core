import { add } from '#scripts/functions/add';
import { destroy } from '#scripts/functions/destroy';
import * as index from '#scripts/functions/index';
import { init } from '#scripts/functions/init';
import { lift } from '#scripts/functions/lift';
import { remove } from '#scripts/functions/remove';
import { softInit } from '#scripts/functions/softInit';

describe('#01 => functions index', () => {
  test('#01 => re-exports add', () => expect(index.add).toBe(add));
  test('#02 => re-exports destroy', () => expect(index.destroy).toBe(destroy));
  test('#03 => re-exports init', () => expect(index.init).toBe(init));
  test('#04 => re-exports lift', () => expect(index.lift).toBe(lift));
  test('#05 => re-exports remove', () => expect(index.remove).toBe(remove));
  test('#06 => re-exports softInit', () => expect(index.softInit).toBe(softInit));

  test('#07 => exposes exactly the six runtime functions', () =>
    expect(Object.keys(index).sort()).toEqual([
      'add',
      'destroy',
      'init',
      'lift',
      'remove',
      'softInit',
    ]));
});
