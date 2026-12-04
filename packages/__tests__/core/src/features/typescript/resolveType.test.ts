import { resolveType } from '#core/features/typescript/resolveType';
import { createRequire } from 'node:module';

type SourceArgument = Parameters<typeof resolveType>[0];
type TypeArgument = Parameters<typeof resolveType>[1];

type MorphVariable = { getType: () => TypeArgument };

type MorphAlias = { getType: () => TypeArgument };

type MorphSourceFile = {
  getVariableDeclaration: (name: string) => MorphVariable | undefined;
  getTypeAlias: (name: string) => MorphAlias | undefined;
};

type MorphProject = {
  createSourceFile: (path: string, text: string) => MorphSourceFile;
};

const tsMorph = createRequire(
  new URL('../../../../../core/package.json', import.meta.url),
)('ts-morph') as {
  Project: new (options: { useInMemoryFileSystem: true }) => MorphProject;
  SymbolFlags: { TypeAlias: number; Alias: number };
};

const project = new tsMorph.Project({ useInMemoryFileSystem: true });

project.createSourceFile(
  '/lib.ts',
  `
export type Imported = { a: string; b: number };
export interface Other { z: boolean }
`,
);

const sourceFile = project.createSourceFile(
  '/main.ts',
  `
import type { Imported, Other } from './lib';
type Simple = string;
type Obj = { x: number; y: string };
type Union = "a" | "b";
type Arr = number[];
type Fn = (a: string) => void;
type Alias = Obj;
type Box<T> = { value: T };
const s = 'a';
const n = 1;
const bool = true;
const nul = null;
const o = { a: 1, b: 'x' };
const arr = [1, 2];
const u: Union = 'a';
const imported: Imported = { a: 'x', b: 1 };
const other: Other = { z: true };
const fn: Fn = () => {};
const boxed: Box<string> = { value: 'a' };
const rec: { a?: number; readonly b: string } = { b: 'x' };
`,
);

const source = sourceFile as unknown as SourceArgument;

const typeOf = (name: string) => sourceFile.getVariableDeclaration(name)!.getType();

const aliasTypeOf = (name: string) => sourceFile.getTypeAlias(name)!.getType();

const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

afterAll(() => warn.mockRestore());

const makeSourceFile = (compilerObject: unknown) =>
  ({
    getProject: () => ({ getTypeChecker: () => ({ compilerObject }) }),
    compilerNode: {},
  }) as unknown as SourceArgument;

const makeChecker = (outputs: string[], overrides: Record<string, unknown> = {}) => {
  let index = 0;

  return {
    typeToString: () => {
      const value = outputs[Math.min(index, outputs.length - 1)];
      index += 1;
      return value;
    },
    getApparentType: (value: unknown) => value,
    getAliasedSymbol: (value: unknown) => value,
    getTypeOfSymbolAtLocation: () => ({}),
    ...overrides,
  };
};

const makeType = (flags: number, overrides: Record<string, unknown> = {}) =>
  ({
    getText: () => 'Input',
    compilerType: { symbol: { flags } },
    ...overrides,
  }) as unknown as TypeArgument;

describe('#01 => literal types', () => {
  test('#01 => keeps a string literal', () => {
    expect(resolveType(source, typeOf('s'))).toBe('"a"');
  });

  test('#02 => keeps a numeric literal', () => {
    expect(resolveType(source, typeOf('n'))).toBe('1');
  });

  test('#03 => keeps a boolean literal', () => {
    expect(resolveType(source, typeOf('bool'))).toBe('true');
  });

  test('#04 => keeps a null literal', () => {
    expect(resolveType(source, typeOf('nul'))).toBe('null');
  });
});

describe('#02 => array types', () => {
  test('#01 => expands an array alias', () => {
    expect(resolveType(source, aliasTypeOf('Arr'))).toBe('Array<number>');
  });

  test('#02 => expands an array literal type', () => {
    expect(resolveType(source, typeOf('arr'))).toBe('Array<number>');
  });
});

describe('#03 => object types', () => {
  test('#01 => expands an object alias', () => {
    expect(resolveType(source, aliasTypeOf('Obj'))).toBe(
      '{ x: number; y: string; }',
    );
  });

  test('#02 => expands an alias of an alias', () => {
    expect(resolveType(source, aliasTypeOf('Alias'))).toBe(
      '{ x: number; y: string; }',
    );
  });

  test('#03 => expands an inferred object literal type', () => {
    expect(resolveType(source, typeOf('o'))).toBe('{ a: number; b: string; }');
  });

  test('#04 => keeps optional and readonly modifiers', () => {
    expect(resolveType(source, typeOf('rec'))).toBe(
      '{ a?: number | undefined; readonly b: string; }',
    );
  });
});

describe('#04 => unions and functions', () => {
  test('#01 => expands a union alias', () => {
    expect(resolveType(source, aliasTypeOf('Union'))).toBe('"a" | "b"');
  });

  test('#02 => expands a variable typed with a union', () => {
    expect(resolveType(source, typeOf('u'))).toBe('"a" | "b"');
  });

  test('#03 => expands a function alias', () => {
    expect(resolveType(source, aliasTypeOf('Fn'))).toBe('(a: string) => void');
  });

  test('#04 => expands a variable typed with a function', () => {
    expect(resolveType(source, typeOf('fn'))).toBe('(a: string) => void');
  });
});

describe('#05 => imported types', () => {
  test('#01 => expands an imported type alias', () => {
    expect(resolveType(source, typeOf('imported'))).toBe(
      '{ a: string; b: number; }',
    );
  });

  test('#02 => keeps an imported interface reference', () => {
    expect(resolveType(source, typeOf('other'))).toBe('import("/lib").Other');
  });
});

describe('#06 => aliases and generics', () => {
  test('#01 => keeps a primitive alias', () => {
    expect(resolveType(source, aliasTypeOf('Simple'))).toBe('string');
  });

  test('#02 => expands a generic alias instance', () => {
    expect(resolveType(source, typeOf('boxed'))).toBe('{ value: string; }');
  });
});

describe('#07 => strategy selection', () => {
  test('#01 => uses the fully formatted type first', () => {
    const checker = makeChecker(['{ full: string; }']);
    expect(resolveType(makeSourceFile(checker), makeType(0))).toBe(
      '{ full: string; }',
    );
  });

  test('#02 => uses the type alias formatting', () => {
    const checker = makeChecker(['Input', '{ alias: string; }']);
    const flags = tsMorph.SymbolFlags.TypeAlias;
    expect(resolveType(makeSourceFile(checker), makeType(flags))).toBe(
      '{ alias: string; }',
    );
  });

  test('#03 => resolves an aliased symbol', () => {
    const checker = makeChecker(['Input', '{ aliased: string; }'], {
      getAliasedSymbol: () => ({ id: 'aliased' }),
    });
    const flags = tsMorph.SymbolFlags.Alias;
    expect(resolveType(makeSourceFile(checker), makeType(flags))).toBe(
      '{ aliased: string; }',
    );
  });

  test('#04 => rejects candidates containing imports', () => {
    const checker = makeChecker([
      'import("./x").Y',
      'import("./x").Y',
      '{ structural: string; }',
    ]);
    expect(resolveType(makeSourceFile(checker), makeType(0))).toBe(
      '{ structural: string; }',
    );
  });

  test('#05 => uses the apparent type', () => {
    const checker = makeChecker(['Input', '{ apparent: string; }']);
    expect(resolveType(makeSourceFile(checker), makeType(0))).toBe(
      '{ apparent: string; }',
    );
  });

  test('#06 => uses the structural expansion', () => {
    const checker = makeChecker(['Input', 'Input', '{ structural: string; }']);
    expect(resolveType(makeSourceFile(checker), makeType(0))).toBe(
      '{ structural: string; }',
    );
  });

  test('#07 => falls back to the original text', () => {
    const checker = makeChecker(['Input']);
    expect(resolveType(makeSourceFile(checker), makeType(0))).toBe('Input');
  });
});

describe('#08 => compiler failures', () => {
  const throwingType = {
    getText: () => 'Input',
    get compilerType(): never {
      throw new Error('boom');
    },
  } as unknown as TypeArgument;

  const checker = makeChecker(['unused']);
  const failingSource = makeSourceFile(checker);

  let result = '';
  let warned = false;

  beforeAll(() => {
    warn.mockClear();
    result = resolveType(failingSource, throwingType);
    warned = warn.mock.calls.length > 0;
  });

  test('#01 => returns the original text', () => {
    expect(result).toBe('Input');
  });

  test('#02 => warns about the failure', () => {
    expect(warned).toBe(true);
  });
});
