import { test, expect, describe } from 'bun:test';
import parseNpmPathSrc from '../src/index.js';
import parseNpmPathDist from '../.workspace/dist/default/esm/index.js';

for (const [label, parseNpmPath] of [
  ['src', parseNpmPathSrc],
  ['dist', parseNpmPathDist],
]) {
  describe(`@fnet/parse-npm-path (${label})`, () => {
    test('parses scoped package without subpath', () => {
      expect(parseNpmPath({ path: '@fnet/cli' })).toEqual({
        path: '@fnet/cli',
        package: '@fnet/cli',
        subpath: null,
      });
    });

    test('parses scoped package with single and nested subpaths', () => {
      expect(parseNpmPath({ path: '@scope/pkg/helpers' })).toEqual({
        path: '@scope/pkg/helpers',
        package: '@scope/pkg',
        subpath: 'helpers',
      });
      expect(parseNpmPath({ path: '@scope/pkg/a/b/c.js' })).toEqual({
        path: '@scope/pkg/a/b/c.js',
        package: '@scope/pkg',
        subpath: 'a/b/c.js',
      });
    });

    test('parses unscoped package with and without subpath', () => {
      expect(parseNpmPath({ path: 'yargs' })).toEqual({
        path: 'yargs',
        package: 'yargs',
        subpath: null,
      });
      expect(parseNpmPath({ path: 'ajv/dist/2020.js' })).toEqual({
        path: 'ajv/dist/2020.js',
        package: 'ajv',
        subpath: 'dist/2020.js',
      });
    });

    test('throws when path is missing or empty', () => {
      expect(() => parseNpmPath({})).toThrow('Path is required');
      expect(() => parseNpmPath({ path: '' })).toThrow('Path is required');
    });

    test('returns null for paths that do not match a package specifier', () => {
      expect(parseNpmPath({ path: '/absolute/path' })).toBeNull();
    });
  });
}
