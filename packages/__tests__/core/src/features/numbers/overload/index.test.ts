import '#core/features/numbers/overload';

describe('#01 => percent', () => {
  test('#01 => converts 10 to 0.1', () => expect((10).percent).toBe(0.1));
  test('#02 => converts 50 to 0.5', () => expect((50).percent).toBe(0.5));
  test('#03 => converts 100 to 1', () => expect((100).percent).toBe(1));
  test('#04 => converts 0 to 0', () => expect((0).percent).toBe(0));

  test('#05 => converts a negative number', () => {
    expect((-25).percent).toBe(-0.25);
  });

  test('#06 => converts a decimal', () => {
    expect((2.5).percent).toBe(0.025);
  });
});

describe('#02 => percentS', () => {
  test('#01 => formats 10', () => expect((10).percentS).toBe('10%'));
  test('#02 => formats 50', () => expect((50).percentS).toBe('50%'));
  test('#03 => formats 100', () => expect((100).percentS).toBe('100%'));

  test('#04 => formats a decimal', () => {
    expect((0.5).percentS).toBe('0.5%');
  });

  test('#05 => formats zero', () => {
    expect((0).percentS).toBe('0%');
  });

  test('#06 => formats a negative number', () => {
    expect((-5).percentS).toBe('-5%');
  });
});

describe('#03 => descriptors', () => {
  test('#01 => percent is non-enumerable', () => {
    expect(
      Object.getOwnPropertyDescriptor(Number.prototype, 'percent')?.enumerable,
    ).toBe(false);
  });

  test('#02 => percent is non-configurable', () => {
    expect(
      Object.getOwnPropertyDescriptor(Number.prototype, 'percent')?.configurable,
    ).toBe(false);
  });

  test('#03 => percentS is non-enumerable', () => {
    expect(
      Object.getOwnPropertyDescriptor(Number.prototype, 'percentS')?.enumerable,
    ).toBe(false);
  });

  test('#04 => percentS is non-configurable', () => {
    expect(
      Object.getOwnPropertyDescriptor(Number.prototype, 'percentS')?.configurable,
    ).toBe(false);
  });
});
