import { typings } from '@bemedev/core/lib/features/functions/typings';
import { typings as typingsAll } from '@bemedev/core/lib/features/functions/typings/all';

describe('#00 => typings re-export', () => {
  test('#01 => is a function', () => expect(typeof typings).toBe('function'));
  test('#02 => is the aggregated typings', () => expect(typings).toBe(typingsAll));
});
