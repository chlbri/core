import { findFirstCallExpression } from '#core/features/typescript/findFirstCallExpression';
import { createRequire } from 'node:module';

type NodeArgument = Parameters<typeof findFirstCallExpression>[0];

type MorphDeclaration = { getInitializer: () => NodeArgument };

type MorphSourceFile = {
  getVariableDeclaration: (name: string) => MorphDeclaration | undefined;
};

type MorphProject = {
  createSourceFile: (path: string, text: string) => MorphSourceFile;
};

const tsMorph = createRequire(
  new URL('../../../../../core/package.json', import.meta.url),
)('ts-morph') as {
  Project: new (options: { useInMemoryFileSystem: true }) => MorphProject;
};

const project = new tsMorph.Project({ useInMemoryFileSystem: true });

const sourceFile = project.createSourceFile(
  '/chain.ts',
  `
const single = first();
const double = first().second();
const triple = first().second().third();
const nestedArgument = foo(bar());
const invokedResult = foo()();
const callProperty = obj.method().prop;
const chainedProperty = first().second().prop;
const identifier = obj;
const directProperty = obj.prop;
const deepProperty = obj.a.b;
const numeric = 1;
const instantiation = new Thing();
`,
);

const initializer = (name: string) =>
  sourceFile.getVariableDeclaration(name)!.getInitializer();

describe('#01 => call chains', () => {
  test('#01 => returns a standalone call', () => {
    expect(findFirstCallExpression(initializer('single')).getText()).toBe('first()');
  });

  test('#02 => returns the first call of a two step chain', () => {
    expect(findFirstCallExpression(initializer('double')).getText()).toBe('first()');
  });

  test('#03 => returns the first call of a three step chain', () => {
    expect(findFirstCallExpression(initializer('triple')).getText()).toBe('first()');
  });

  test('#04 => ignores calls nested as arguments', () => {
    expect(findFirstCallExpression(initializer('nestedArgument')).getText()).toBe(
      'foo(bar())',
    );
  });

  test('#05 => reduces an invoked call to its identifier', () => {
    expect(findFirstCallExpression(initializer('invokedResult')).getText()).toBe(
      'foo',
    );
  });

  test('#06 => returns a called property expression', () => {
    expect(findFirstCallExpression(initializer('callProperty')).getText()).toBe(
      'obj.method',
    );
  });

  test('#07 => reduces a property chain to its callee', () => {
    expect(findFirstCallExpression(initializer('chainedProperty')).getText()).toBe(
      'first',
    );
  });
});

describe('#02 => non call expressions', () => {
  test('#01 => returns an identifier unchanged', () => {
    expect(findFirstCallExpression(initializer('identifier')).getText()).toBe('obj');
  });

  test('#02 => returns a direct property access unchanged', () => {
    expect(findFirstCallExpression(initializer('directProperty')).getText()).toBe(
      'obj.prop',
    );
  });

  test('#03 => reduces a deep property access to its root', () => {
    expect(findFirstCallExpression(initializer('deepProperty')).getText()).toBe(
      'obj',
    );
  });

  test('#04 => returns a numeric literal unchanged', () => {
    expect(findFirstCallExpression(initializer('numeric')).getText()).toBe('1');
  });

  test('#05 => returns an instantiation unchanged', () => {
    expect(findFirstCallExpression(initializer('instantiation')).getText()).toBe(
      'new Thing()',
    );
  });
});
