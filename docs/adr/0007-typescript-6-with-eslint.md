# ADR-0007: TypeScript 6とESLintを採用する

## Status

Accepted（2026-12-08）

## Context

TypeScript 7が正式リリースされ、大幅に速くなった（[Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/?p=5246)）。
しかしtypescript-eslintは7系に対応しておらず、依存の範囲は`>=4.8.4 <6.1.0`のまま（`npm view typescript-eslint peerDependencies`）。

create-vite（9.4.0で確認）は、既定ではOxlint＋TypeScript 7の雛形を生成する（`npm create vite@latest -- --help`）。
`--eslint`を指定すると、TypeScriptは`~6.0.3`に固定される（[vite/packages/create-vite/template-react-ts/package.json](https://github.com/vitejs/vite/blob/create-vite%409.4.0/packages/create-vite/src/index.ts)の984行目）。

初学者なので、リンタは事実上の標準であるESLintから始めたい。

## Decision

1. リンタ：ESLintを使う。
2. TypeScript：6.0系になる。
3. 次のいずれかを満たしたら見直し、新しいADRに記録する。
   1. typescript-eslintの最新の安定版で、`typescript`の依存の範囲（`peerDependencies`）が7系を含む。
   2. Oxlintを調査し、移行できることを確認する。

## Consequences

- 広く使われているESLintの知識をそのまま使える。
- 7系より遅い。今の規模では問題にならないが、コードが増えると影響が出る。
- VS Code同梱のエディタ側のTypeScript型チェックが6.0系から外れたら、ワークスペースの版に切り替える必要がある。

## Alternatives

- Oxlint＋TypeScript 7（create-viteの既定）：リントも型チェックも速い。しかし標準的なESLintの知識が得られない。
- TypeScript 7と6.0を並べて入れる：TypeScriptチームが案内している方法だが、create-viteが生成する構成から外れる。
