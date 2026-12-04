import { parseObject } from '#core/features/typescript/parseObject';

describe('#01 => literal values', () => {
  test('#01 => parses a numeric literal', () => {
    expect(parseObject('{ a: 1 }')).toEqual({ a: 1 });
  });

  test('#02 => parses a string literal', () => {
    expect(parseObject('{ a: "text" }')).toEqual({ a: 'text' });
  });

  test('#03 => parses a true literal', () => {
    expect(parseObject('{ a: true }')).toEqual({ a: true });
  });

  test('#04 => parses a false literal', () => {
    expect(parseObject('{ a: false }')).toEqual({ a: false });
  });

  test('#05 => parses a null literal', () => {
    expect(parseObject('{ a: null }')).toEqual({ a: null });
  });

  test('#06 => parses every primitive together', () => {
    expect(parseObject('{ a: 1, b: "x", c: true, d: false, e: null }')).toEqual({
      a: 1,
      b: 'x',
      c: true,
      d: false,
      e: null,
    });
  });
});

describe('#02 => nested structures', () => {
  test('#01 => parses a nested object', () => {
    expect(parseObject('{ a: { b: 1 } }')).toEqual({ a: { b: 1 } });
  });

  test('#02 => parses an array of literals', () => {
    expect(parseObject('{ a: [1, 2, 3] }')).toEqual({ a: [1, 2, 3] });
  });

  test('#03 => parses an array of objects', () => {
    expect(parseObject('{ a: [{ x: 1 }, { y: 2 }] }')).toEqual({
      a: [{ x: 1 }, { y: 2 }],
    });
  });

  test('#04 => parses deeply mixed values', () => {
    expect(parseObject('{ a: { b: [true, null, "z"] } }')).toEqual({
      a: { b: [true, null, 'z'] },
    });
  });

  test('#05 => parses an empty object', () => {
    expect(parseObject('{}')).toEqual({});
  });
});

describe('#03 => non literal values', () => {
  test('#01 => keeps an identifier as text', () => {
    expect(parseObject('{ a: foo }')).toEqual({ a: 'foo' });
  });

  test('#02 => keeps a binary expression as text', () => {
    expect(parseObject('{ a: 1 + 2 }')).toEqual({ a: '1 + 2' });
  });

  test('#03 => keeps a template literal as text', () => {
    expect(parseObject('{ a: `tpl` }')).toEqual({ a: '`tpl`' });
  });

  test('#04 => keeps a negative number as text', () => {
    expect(parseObject('{ a: -1 }')).toEqual({ a: '-1' });
  });

  test('#05 => keeps undefined as text', () => {
    expect(parseObject('{ a: undefined }')).toEqual({ a: 'undefined' });
  });
});

describe('#04 => ignored properties', () => {
  test('#01 => drops shorthand properties', () => {
    expect(parseObject('{ a }')).toEqual({});
  });

  test('#02 => drops spread properties', () => {
    expect(parseObject('{ ...rest, a: 1 }')).toEqual({ a: 1 });
  });

  test('#03 => drops methods and accessors', () => {
    expect(parseObject('{ fn() {}, get x() { return 1; } }')).toEqual({});
  });
});

describe('#05 => non object literals', () => {
  test('#01 => returns null for a numeric literal', () => {
    expect(parseObject('123')).toBeNull();
  });

  test('#02 => returns null for a null literal', () => {
    expect(parseObject('null')).toBeNull();
  });

  test('#03 => returns null for an array literal', () => {
    expect(parseObject('[1, 2]')).toBeNull();
  });

  test('#04 => returns null for an identifier', () => {
    expect(parseObject('value')).toBeNull();
  });

  test('#05 => returns null for an empty source', () => {
    expect(parseObject('')).toBeNull();
  });
});

describe('#06 => parsing failures', () => {
  const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);

  const bad = {
    toString: () => {
      throw new Error('boom');
    },
  } as unknown as string;

  afterAll(() => error.mockRestore());

  test('#01 => returns null', () => {
    expect(parseObject(bad)).toBeNull();
  });

  test('#02 => logs the error', () => {
    parseObject(bad);
    expect(error).toHaveBeenCalled();
  });
});
