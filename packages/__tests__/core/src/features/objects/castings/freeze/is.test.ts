import is from '#core/features/objects/castings/freeze/is';
import readonlyIs from '#core/features/objects/castings/readonly/is';

describe('#01 => freeze is alias', () => {
  test('#01 => matches the readonly is', () => expect(is).toBe(readonlyIs));

  test('#02 => detects a frozen object', () =>
    expect(is(Object.freeze({}))).toBe(true));
});
