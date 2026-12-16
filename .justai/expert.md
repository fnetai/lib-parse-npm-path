---
tags:
  - parse-npm-path
  - flownet
  - index
  - node
  - npm

summary: |
  The index for `fnetai/lib-parse-npm-path` (`@fnet/parse-npm-path`, formerly
  `@flownet/lib-parse-npm-path`): a Flownet node that splits an npm module path (scoped or
  unscoped) into `{ path, package, subpath }`. Used by `@fnet/cli`'s flow builder.

queries:
  # Questions
  - "What is @fnet/parse-npm-path?"
  - "How does Flownet split a scoped npm import path into package name and subpath?"
  - "What happened to @flownet/lib-parse-npm-path?"

  # Noun/keyword phrases
  - "parse-npm-path"
  - "npm package subpath parser"

  # Imperative/task forms
  - "Parse an npm import path into package name and subpath"
---

# `@fnet/parse-npm-path`

A Flownet node that splits an npm import specifier (such as `@scope/pkg/sub/file` or
`lodash/merge`) into `{ path, package, subpath }`.

| Document | What it answers |
|---|---|
| [reference/parse-npm-path.md](expert/reference/parse-npm-path.md) | What it parses, its input and output, who composes it, how to build and test it, and the move from `@flownet/lib-parse-npm-path` to `@fnet/parse-npm-path`. |

Sources synced with it: `src/` (the node).
