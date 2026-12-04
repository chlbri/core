import { extractExportsRecursively } from '#core/features/typescript/helpers';
import { createRequire } from 'node:module';

type SourceFileLike = { getFilePath: () => string };

type MorphProject = {
  createSourceFile: (path: string, text: string) => SourceFileLike;
};

const tsMorph = createRequire(
  new URL('../../../../../core/package.json', import.meta.url),
)('ts-morph') as {
  Project: new (options: { useInMemoryFileSystem: true }) => MorphProject;
};

const project = new tsMorph.Project({ useInMemoryFileSystem: true });

project.createSourceFile('/base.ts', `export default function base() {}`);

project.createSourceFile(
  '/dependency.ts',
  `
import base from './base';
import * as ns from './base';
export const fromDep = base;
export const nsDep = ns;
export type DepType = { d: string };
`,
);

const sourceFile = project.createSourceFile(
  '/main.ts',
  `
export { fromDep } from './dependency';
export type Local<T> = { value: T };
export const withInitializer = 1;
export let withoutInitializer: number;
export function declared(a: string): number { return 1; }
export class Declared extends Base implements Shape { prop: string = ''; }
export interface Shape { id: number }
export interface Extended extends Shape { extra: boolean }
`,
);

const run = (source: SourceFileLike, visited?: Set<string>) =>
  extractExportsRecursively(
    project as unknown as Parameters<typeof extractExportsRecursively>[0],
    source as unknown as Parameters<typeof extractExportsRecursively>[1],
    visited,
  );

const result = run(sourceFile);

const find = (name: string) => result.find((entry: any) => entry.name === name);

describe('#01 => visited guard', () => {
  test('#01 => returns nothing for an already visited file', () => {
    const visited = new Set([sourceFile.getFilePath()]);
    expect(run(sourceFile, visited)).toEqual([]);
  });

  test('#02 => returns exports for an unvisited file', () => {
    expect(run(sourceFile, new Set(['/other.ts']))).toHaveLength(8);
  });
});

describe('#02 => type aliases', () => {
  test('#01 => reports the declaration kind', () => {
    expect(find('Local').type).toBe('TypeAliasDeclaration');
  });

  test('#02 => reports the type parameters', () => {
    expect(find('Local').typeParameters).toEqual(['T']);
  });

  test('#03 => reports the type definition', () => {
    expect(find('Local').typeDefinition).toBe('{ value: T }');
  });
});

describe('#03 => variables', () => {
  test('#01 => reports an initializer', () => {
    expect(find('withInitializer').hasInitializer).toBe(true);
  });

  test('#02 => reports the initializer text', () => {
    expect(find('withInitializer').initializerText).toBe('1');
  });

  test('#03 => reports a missing initializer', () => {
    expect(find('withoutInitializer').hasInitializer).toBe(false);
  });
});

describe('#04 => functions', () => {
  test('#01 => reports the parameters', () => {
    expect(find('declared').parameters).toEqual([{ name: 'a', type: 'string' }]);
  });

  test('#02 => reports the return type', () => {
    expect(find('declared').returnType).toBe('number');
  });
});

describe('#05 => classes', () => {
  test('#01 => reports the extended class', () => {
    expect(find('Declared').extends).toBe('Base');
  });

  test('#02 => reports the implemented interfaces', () => {
    expect(find('Declared').implements).toEqual(['Shape']);
  });

  test('#03 => reports the properties', () => {
    expect(find('Declared').properties).toEqual([{ name: 'prop', type: 'string' }]);
  });
});

describe('#06 => interfaces', () => {
  test('#01 => reports an empty extends list', () => {
    expect(find('Shape').extends).toEqual([]);
  });

  test('#02 => reports the properties', () => {
    expect(find('Shape').properties).toEqual([{ name: 'id', type: 'number' }]);
  });

  test('#03 => reports the extended interfaces', () => {
    expect(find('Extended').extends).toEqual(['Shape']);
  });
});

describe('#07 => foreign declarations', () => {
  test('#01 => marks them as recursive', () => {
    expect(find('fromDep').type).toBe('recursive');
  });

  test('#02 => reports the source file path', () => {
    expect(find('fromDep').filePath).toBe('/dependency.ts');
  });

  test('#03 => reports the default import', () => {
    expect(find('fromDep').imports[0].defaultImport).toBe('base');
  });

  test('#04 => reports the namespace import', () => {
    expect(find('fromDep').imports[1].namespaceImport).toBe('ns');
  });

  test('#05 => reports the extracted declarations', () => {
    const names = find('fromDep').declarations.map((entry: any) => entry.name);
    expect(names).toEqual(['fromDep', 'nsDep', 'DepType']);
  });
});
