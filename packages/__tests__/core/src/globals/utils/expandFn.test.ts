import { expandFn } from '#utils/expandFn';

const main = (value: number) => value;

describe('#01 => expandFn', () => {
  test('#00 => is a function', () => expect(typeof expandFn).toBe('function'));
  test('#01 => exposes typed', () => expect(typeof expandFn.typed).toBe('function'));

  test('#02 => returns the main function unchanged', () => {
    expect(expandFn(main)).toBe(main);
  });

  test('#03 => treats undefined extensions as absent', () => {
    expect(expandFn(main, undefined)).toBe(main);
  });

  test('#04 => treats an empty extension as absent', () => {
    expect(expandFn(main, {})).toBe(main);
  });
});

describe('#02 => extensions', () => {
  const out = expandFn(main, { label: 'x' });

  test('#00 => returns the main reference', () => expect(out).toBe(main));
  test('#01 => attaches the label', () => expect(out.label).toBe('x'));
  test('#02 => keeps the call behaviour', () => expect(out(2)).toBe(2));

  test('#03 => attaches several members', () => {
    const multi = expandFn(main, { label: 'a', count: 2 });
    expect(multi.count).toBe(2);
  });
});

describe('#03 => overriding', () => {
  const labeled = Object.assign((value: number) => value, { label: 'a' });
  const out = expandFn(labeled, { label: 'b' });

  test('#00 => returns the main reference', () => expect(out).toBe(labeled));
  test('#01 => overrides the existing property', () => expect(out.label).toBe('b'));

  test('#02 => keeps the call behaviour', () => {
    expect(out(3)).toBe(3);
  });
});

describe('#04 => typed', () => {
  test('#00 => returns the main function unchanged', () => {
    expect(expandFn.typed(main)).toBe(main);
  });

  test('#01 => attaches extensions', () => {
    const out = (expandFn.typed as any)(main, { label: 'x' });
    expect(out.label).toBe('x');
  });

  test('#02 => keeps the call behaviour', () => {
    const out = (expandFn.typed as any)(main, { label: 'x' });
    expect(out(4)).toBe(4);
  });

  test('#03 => returns the main reference with extensions', () => {
    const out = (expandFn.typed as any)(main, { label: 'x' });
    expect(out).toBe(main);
  });
});
