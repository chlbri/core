import { resolveModuleSpecifier } from '#core/features/typescript/helpers';

type ProjectArgument = Parameters<typeof resolveModuleSpecifier>[0];

const projectWith = (options: unknown) =>
  ({ getCompilerOptions: () => options }) as unknown as ProjectArgument;

const throwingProject = {
  getCompilerOptions: () => {
    throw new Error('boom');
  },
} as unknown as ProjectArgument;

const pathsProject = projectWith({
  baseUrl: '/base',
  paths: {
    '@foo/*': ['/src/foo/*', '/alt/*'],
    '@bar': ['/src/bar'],
    '@empty/*': [],
  },
});

describe('#01 => relative specifiers', () => {
  test('#01 => keeps a direct relative specifier', () => {
    expect(resolveModuleSpecifier(pathsProject, './local')).toBe('./local');
  });

  test('#02 => keeps a parent relative specifier', () => {
    expect(resolveModuleSpecifier(pathsProject, '../parent')).toBe('../parent');
  });

  test('#03 => keeps a deep relative specifier', () => {
    expect(resolveModuleSpecifier(pathsProject, '../../deep/file')).toBe(
      '../../deep/file',
    );
  });
});

describe('#02 => path mappings', () => {
  test('#01 => maps a prefix to its first target', () => {
    expect(resolveModuleSpecifier(pathsProject, '@foo/x')).toBe('/src/foo/x');
  });

  test('#02 => keeps the suffix of a mapped specifier', () => {
    expect(resolveModuleSpecifier(pathsProject, '@foo/a/b')).toBe('/src/foo/a/b');
  });

  test('#03 => maps a bare pattern', () => {
    expect(resolveModuleSpecifier(pathsProject, '@foo')).toBe('/src/foo');
  });

  test('#04 => maps an exact pattern', () => {
    expect(resolveModuleSpecifier(pathsProject, '@bar')).toBe('/src/bar');
  });

  test('#05 => maps specifiers sharing a pattern prefix', () => {
    expect(resolveModuleSpecifier(pathsProject, '@fooey/x')).toBe('/src/fooey/x');
  });

  test('#06 => falls back to an empty mapping base', () => {
    expect(resolveModuleSpecifier(pathsProject, '@empty/x')).toBe('/x');
  });
});

describe('#03 => unmatched specifiers', () => {
  test('#01 => keeps a bare package name', () => {
    expect(resolveModuleSpecifier(pathsProject, 'react')).toBe('react');
  });

  test('#02 => keeps an unmatched scoped package', () => {
    expect(resolveModuleSpecifier(pathsProject, '@other/x')).toBe('@other/x');
  });

  test('#03 => keeps a nested package specifier', () => {
    expect(resolveModuleSpecifier(pathsProject, 'lodash/fp')).toBe('lodash/fp');
  });
});

describe('#04 => missing options', () => {
  test('#01 => keeps the specifier without paths', () => {
    expect(resolveModuleSpecifier(projectWith({ baseUrl: '/' }), '@foo/x')).toBe(
      '@foo/x',
    );
  });

  test('#02 => keeps the specifier without baseUrl', () => {
    expect(
      resolveModuleSpecifier(
        projectWith({ paths: { '@foo/*': ['/src/foo/*'] } }),
        '@foo/x',
      ),
    ).toBe('@foo/x');
  });

  test('#03 => keeps the specifier without options', () => {
    expect(resolveModuleSpecifier(projectWith({}), '@foo/x')).toBe('@foo/x');
  });

  test('#04 => keeps the specifier with empty paths', () => {
    expect(
      resolveModuleSpecifier(projectWith({ baseUrl: '/base', paths: {} }), '@foo/x'),
    ).toBe('@foo/x');
  });
});

describe('#05 => thrown errors', () => {
  test('#01 => keeps an absolute specifier', () => {
    expect(resolveModuleSpecifier(throwingProject, '@foo/x')).toBe('@foo/x');
  });

  test('#02 => keeps a relative specifier', () => {
    expect(resolveModuleSpecifier(throwingProject, './local')).toBe('./local');
  });
});
