// import { extractFromFile } from '#core/features/typescript/extractFromFile';
import { extractFromFile } from '@bemedev/core/lib/features/typescript/extractFromFile';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

let directory = '';
let output: ReturnType<typeof extractFromFile>;
let emptyOutput: ReturnType<typeof extractFromFile>;

const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

beforeAll(() => {
  directory = mkdtempSync(join(tmpdir(), 'core-typescript-'));

  writeFileSync(
    join(directory, 'helper.ts'),
    `
export const helper = () => 1;
export type HelperType = { help: string };
export interface HelperInterface { h: number }
`,
  );

  writeFileSync(join(directory, 'deep.ts'), `export const deepValue = 7;\n`);

  writeFileSync(
    join(directory, 'main.ts'),
    `
import { helper, HelperType } from './helper';
import type { HelperInterface } from './helper';
export * from './deep';
export type Alias<T> = { value: T };
export type Simple = string;
export const constant = 42;
export const text = 'hello';
export const arrow = () => 1;
export let uninitialized: number;
export const viaProp = ns.make(1);
export function fn(a: string, b?: number): string { return a; }
export class C extends Object implements I { prop: string = ''; static s = 1; }
export interface I extends HelperInterface { id: number; }
export function getArgs(): { x: number } { return { x: 1 }; }
export function inner(n: number): number { return n; }
export function outer(n: number): number { return n; }
export const created = make(1, { a: 1 }, 2 + 3, helper, getArgs());
export const chain = make(1).next(2);
export const nested = outer(inner(1));
export { helper as reexported } from './helper';
`,
  );

  writeFileSync(join(directory, 'empty.ts'), `\n`);

  output = extractFromFile(join(directory, 'main.ts'));
  emptyOutput = extractFromFile(join(directory, 'empty.ts'));
}, 50_000);

afterAll(() => {
  warn.mockRestore();
  rmSync(directory, { recursive: true, force: true });
});

const findExport = (name: string) =>
  output.exports.find((entry: any) => entry.name === name);

const findType = (name: string) => output.types.find(entry => entry.name === name);

const findVariable = (name: string) =>
  output.variables.find(entry => entry.name === name)!;

describe('#01 => type alias exports', () => {
  test('#01 => reports the declaration kind', () => {
    expect(findExport('Alias').type).toBe('TypeAliasDeclaration');
  });

  test('#02 => reports the type parameters', () => {
    expect(findExport('Alias').typeParameters).toEqual(['T']);
  });

  test('#03 => reports the type definition', () => {
    expect(findExport('Alias').typeDefinition).toBe('{ value: T }');
  });

  test('#04 => reports a primitive alias', () => {
    expect(findExport('Simple').typeDefinition).toBe('string');
  });
});

describe('#02 => function exports', () => {
  test('#01 => reports the parameters', () => {
    expect(findExport('fn').parameters).toEqual([
      { name: 'a', type: 'string' },
      { name: 'b', type: 'number' },
    ]);
  });

  test('#02 => reports the return type', () => {
    expect(findExport('fn').returnType).toBe('string');
  });
});

describe('#03 => class exports', () => {
  test('#01 => reports the extended class', () => {
    expect(findExport('C').extends).toBe('Object');
  });

  test('#02 => reports the implemented interfaces', () => {
    expect(findExport('C').implements).toEqual(['I']);
  });

  test('#03 => reports the properties', () => {
    expect(findExport('C').properties).toEqual([
      { name: 'prop', type: 'string' },
      { name: 's', type: undefined },
    ]);
  });
});

describe('#04 => interface exports', () => {
  test('#01 => reports the extended interfaces', () => {
    expect(findExport('I').extends).toEqual(['HelperInterface']);
  });

  test('#02 => reports the properties', () => {
    expect(findExport('I').properties).toEqual([{ name: 'id', type: 'number' }]);
  });
});

describe('#05 => variable exports', () => {
  test('#01 => reports the presence of an initializer', () => {
    expect(findExport('constant').hasInitializer).toBe(true);
  });

  test('#02 => reports the initializer text', () => {
    expect(findExport('constant').initializerText).toBe('42');
  });

  test('#03 => reports a missing initializer', () => {
    expect(findExport('uninitialized').hasInitializer).toBe(false);
  });
});

describe('#06 => recursive exports', () => {
  test('#01 => marks a re-export as recursive', () => {
    expect(findExport('reexported').type).toBe('recursive');
  });

  test('#02 => reports the re-export source file', () => {
    expect(realpathSync(findExport('reexported').filePath)).toBe(
      realpathSync(join(directory, 'helper.ts')),
    );
  });

  test('#03 => reports the re-export declarations', () => {
    const names = findExport('reexported').declarations.map(
      (entry: any) => entry.name,
    );
    expect(names).toEqual(
      expect.arrayContaining(['helper', 'HelperType', 'HelperInterface']),
    );
  });

  test('#04 => marks a star re-export as recursive', () => {
    expect(findExport('deepValue').type).toBe('recursive');
  });

  test('#05 => reports the star re-export source file', () => {
    expect(realpathSync(findExport('deepValue').filePath)).toBe(
      realpathSync(join(directory, 'deep.ts')),
    );
  });
});

describe('#07 => imports', () => {
  test('#01 => reports every import declaration', () => {
    expect(output.imports).toHaveLength(2);
  });

  test('#02 => reports named imports', () => {
    expect(output.imports[0]).toEqual({
      moduleSpecifier: './helper',
      namedImports: ['helper', 'HelperType'],
    });
  });

  test('#03 => reports type-only named imports', () => {
    expect(output.imports[1]).toEqual({
      moduleSpecifier: './helper',
      namedImports: ['HelperInterface'],
    });
  });
});

describe('#08 => types', () => {
  test('#01 => reports every type alias', () => {
    expect(output.types).toHaveLength(2);
  });

  test('#02 => reports a generic alias', () => {
    expect(findType('Alias')).toEqual({
      name: 'Alias',
      typeParameters: ['T'],
      type: '{ value: T }',
    });
  });

  test('#03 => reports a simple alias', () => {
    expect(findType('Simple')).toEqual({
      name: 'Simple',
      typeParameters: [],
      type: 'string',
    });
  });
});

describe('#09 => variables', () => {
  test('#01 => reports every variable declaration', () => {
    expect(output.variables.map(entry => entry.name)).toEqual([
      'constant',
      'text',
      'arrow',
      'uninitialized',
      'viaProp',
      'created',
      'chain',
      'nested',
    ]);
  });

  test('#02 => reports no function for a literal', () => {
    expect(findVariable('constant').function).toBeUndefined();
  });

  test('#03 => reports no function for an arrow function', () => {
    expect(findVariable('arrow').function).toBeUndefined();
  });

  test('#04 => reports no function for a member call', () => {
    expect(findVariable('viaProp').function).toBeUndefined();
  });

  test('#05 => reports the first called function', () => {
    expect(findVariable('created').function).toBe('make');
  });

  test('#06 => reports every argument of the first call', () => {
    expect(findVariable('created').params).toEqual([
      '1',
      { a: 1 },
      '2 + 3',
      'helper',
      '{ x: number; }',
    ]);
  });

  test('#07 => reduces a call chain to its first call', () => {
    expect(findVariable('chain').params).toEqual(['1']);
  });

  test('#08 => reports the outer function of a nested call', () => {
    expect(findVariable('nested').function).toBe('outer');
  });

  test('#09 => resolves a call argument to its return type', () => {
    expect(findVariable('nested').params).toEqual(['number']);
  });
});

describe('#10 => empty file', () => {
  test('#01 => reports no exports', () => {
    expect(emptyOutput.exports).toEqual([]);
  });

  test('#02 => reports no imports', () => {
    expect(emptyOutput.imports).toEqual([]);
  });

  test('#03 => reports no types', () => {
    expect(emptyOutput.types).toEqual([]);
  });

  test('#04 => reports no variables', () => {
    expect(emptyOutput.variables).toEqual([]);
  });
});
