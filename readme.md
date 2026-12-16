# @fnet/parse-npm-path

> **New name.** From version 0.1.9, this package is published as `@fnet/parse-npm-path`. The old name, `@flownet/lib-parse-npm-path`, stays on npm (last version 0.1.8) and gets no more updates.

A Flownet node that splits an npm import specifier into its package name and optional subpath.

```js
import parseNpmPath from '@fnet/parse-npm-path';

parseNpmPath({ path: '@scope/pkg/sub/file.js' });
// { path: '@scope/pkg/sub/file.js', package: '@scope/pkg', subpath: 'sub/file.js' }

parseNpmPath({ path: 'lodash/merge' });
// { path: 'lodash/merge', package: 'lodash', subpath: 'merge' }

parseNpmPath({ path: 'yargs' });
// { path: 'yargs', package: 'yargs', subpath: null }
```

Throws `Error('Path is required')` when `path` is missing or empty, and returns `null` if the string does not match a package specifier.

## Build and test

```sh
fnode build
bun test test
```
