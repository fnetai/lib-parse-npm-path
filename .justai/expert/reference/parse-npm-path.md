---
tags:
  - parse-npm-path
  - reference
  - npm
  - node

summary: |
  The reference for `@fnet/parse-npm-path`: a synchronous Flownet node that parses a scoped or
  unscoped npm specifier into `{ path, package, subpath }`, throws `Error('Path is required')`
  when `path` is falsy, and returns `null` when unmatched. Used by `@fnet/cli`'s flow builder
  to separate package names from subpaths. Covers input, output, build/test, and the npm rename
  from `@flownet/lib-parse-npm-path`.

queries:
  # Questions
  - "What does @fnet/parse-npm-path return for scoped and unscoped paths?"
  - "What does parse-npm-path do when path is missing or empty?"
  - "Where does @fnet/cli use @fnet/parse-npm-path?"
  - "Should I use @flownet/lib-parse-npm-path or @fnet/parse-npm-path?"

  # Noun/keyword phrases
  - "parseNpmPath package subpath"
  - "scoped npm import path parsing"

  # Imperative/task forms
  - "Split an npm specifier into package and subpath"
---

# `@fnet/parse-npm-path`

## What it is for

When a flow or build step references an npm import such as `@scope/pkg/helpers/run` or
`ajv/dist/2020.js`, the builder needs the installable package name separately from the subpath
inside that package. This node parses the specifier synchronously and returns both parts.

## Input

| Field | Required | |
|---|---|---|
| `path` | yes | npm module specifier string (scoped or unscoped, with or without subpath) |

If `path` is missing or empty, it throws `Error('Path is required')`.

## What it returns

```js
import parseNpmPath from '@fnet/parse-npm-path';

parseNpmPath({ path: '@fnet/cli/bin/fnet' });
// { path: '@fnet/cli/bin/fnet', package: '@fnet/cli', subpath: 'bin/fnet' }

parseNpmPath({ path: 'yargs/helpers' });
// { path: 'yargs/helpers', package: 'yargs', subpath: 'helpers' }

parseNpmPath({ path: 'semver' });
// { path: 'semver', package: 'semver', subpath: null }
```

- **Scoped** (`@scope/pkg` or `@scope/pkg/a/b`): `package` is `'@scope/pkg'`, `subpath` is `'a/b'` or `null`.
- **Unscoped** (`pkg` or `pkg/a/b`): `package` is `'pkg'`, `subpath` is `'a/b'` or `null`.
- **Unmatched** (e.g. a leading `/` such as `'/abs/path'`): returns `null`.

## Who composes it

- **`@fnet/cli`** (`src/builder/runtimes/bun/flow-builder.js`): resolves npm package names and
  subpaths while generating flow imports and package dependencies.

## The npm name

The node was published as `@flownet/lib-parse-npm-path` (last version `0.1.8`). From version
`0.1.9` it is published as `@fnet/parse-npm-path`. The old name stays on npm and receives no
further updates.

## Build and test

```sh
fnode build          # builds .workspace/dist (bun runtime)
bun test test        # test/parse-npm-path.test.js
```

## Limits

- Does not strip version specifiers (e.g. `pkg@1.0.0/sub` keeps `@1.0.0` in `package`).
- Does not validate npm naming rules beyond the slash-delimited structure.
