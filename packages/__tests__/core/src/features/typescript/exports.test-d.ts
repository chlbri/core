import { extractFromFile } from '#core/features/typescript/extractFromFile';
import { findFirstCallExpression } from '#core/features/typescript/findFirstCallExpression';
import {
  extractExportsRecursively,
  resolveModuleSpecifier,
} from '#core/features/typescript/helpers';
import { parseObject } from '#core/features/typescript/parseObject';
import { resolveType } from '#core/features/typescript/resolveType';

type ExtractResult = {
  exports: any;
  imports: { moduleSpecifier: string; namedImports: string[] }[];
  types: { name: string; typeParameters: string[]; type: string }[];
  variables: { name: string; function: string | undefined; params: any[] }[];
};

describe('#01 => extractFromFile', () => {
  test('#01 => is a function', () => {
    expectTypeOf(extractFromFile).toBeFunction();
  });

  test('#02 => accepts a string path', () => {
    expectTypeOf(extractFromFile).parameter(0).toBeString();
  });

  test('#03 => returns the extracted structure', () => {
    expectTypeOf(extractFromFile).returns.toEqualTypeOf<ExtractResult>();
  });

  test('#04 => returns typed imports', () => {
    expectTypeOf(extractFromFile)
      .returns.toHaveProperty('imports')
      .toEqualTypeOf<{ moduleSpecifier: string; namedImports: string[] }[]>();
  });

  test('#05 => returns typed variables', () => {
    expectTypeOf(extractFromFile)
      .returns.toHaveProperty('variables')
      .toEqualTypeOf<
        { name: string; function: string | undefined; params: any[] }[]
      >();
  });
});

describe('#02 => findFirstCallExpression', () => {
  test('#01 => accepts a node', () => {
    expectTypeOf(findFirstCallExpression).parameter(0).toBeObject();
  });

  test('#02 => has a typed node parameter', () => {
    expectTypeOf(findFirstCallExpression).parameter(0).not.toBeAny();
  });

  test('#03 => returns an untyped node', () => {
    expectTypeOf(findFirstCallExpression).returns.toBeAny();
  });
});

describe('#03 => parseObject', () => {
  test('#01 => accepts a string', () => {
    expectTypeOf(parseObject).parameter(0).toBeString();
  });

  test('#02 => returns an untyped value', () => {
    expectTypeOf(parseObject).returns.toBeAny();
  });
});

describe('#04 => resolveType', () => {
  test('#01 => accepts a source file', () => {
    expectTypeOf(resolveType).parameter(0).toBeObject();
  });

  test('#02 => accepts a type', () => {
    expectTypeOf(resolveType).parameter(1).toBeObject();
  });

  test('#03 => returns a string', () => {
    expectTypeOf(resolveType).returns.toBeString();
  });
});

describe('#05 => resolveModuleSpecifier', () => {
  test('#01 => accepts a project', () => {
    expectTypeOf(resolveModuleSpecifier).parameter(0).toBeObject();
  });

  test('#02 => accepts a module specifier', () => {
    expectTypeOf(resolveModuleSpecifier).parameter(1).toBeString();
  });

  test('#03 => returns a string', () => {
    expectTypeOf(resolveModuleSpecifier).returns.toBeString();
  });
});

describe('#06 => extractExportsRecursively', () => {
  test('#01 => accepts a project', () => {
    expectTypeOf(extractExportsRecursively).parameter(0).toBeObject();
  });

  test('#02 => accepts a source file', () => {
    expectTypeOf(extractExportsRecursively).parameter(1).toBeObject();
  });

  test('#03 => accepts an optional visited set', () => {
    expectTypeOf(extractExportsRecursively)
      .parameter(2)
      .toEqualTypeOf<Set<string> | undefined>();
  });

  test('#04 => returns an untyped value', () => {
    expectTypeOf(extractExportsRecursively).returns.toBeAny();
  });
});
