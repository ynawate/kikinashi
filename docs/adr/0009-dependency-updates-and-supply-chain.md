# ADR-0009: 依存の更新とサプライチェーン対策

## Status

Accepted（2026-12-15）

## Context

gem、npmパッケージ、GitHub Actions、Dev ContainerのFeatureを1人で保守する。
古いままだと脆弱性が残り、外部のコードを無条件に取り込むと悪意のあるコードが入りうる。

## Decision

1. 依存の更新は、Dependabotの version updates と security updates で行う。版の追従と脆弱性の修正を、CIで検査されるPRにするため。
2. Dockerfileのベースイメージは、Dependabotの対象にしない。Dependabotは`.ruby-version`を更新せず、Rubyの版が食い違うため。
3. コードの解析にはCodeQLの既定のセットアップを使い、ルールセットで結果を必須にする。解析用のワークフローを保守せずに済む。
4. アクションは`uses:`にタグを書き、`actions.lock`で実行するコミットを固定する。タグは後から別のコミットに付け替えられるため（[Workflow dependency lockfiles](https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles)）。ロックファイルの更新漏れは`verify`ジョブで検出し、必須のチェックにする。

## Consequences

- 更新のPRをレビューしてマージする手間が増える。
- version updates は、新しい版の公開から3日待つ（`brakeman`を除く）。security updates は待たない。
- ワークフローを足すか`uses:`を手で変えたら、`gh actions-lock`の実行が必要になる。
- CodeQLとルールセットの設定はリポジトリのファイルに残らず、変更してもPRに現れない。

## Alternatives

- `uses:`にコミットのSHAを直接書く：拡張機能は要らないが、アクションが内部で呼ぶアクションまでは固定できない。
- CodeQLの高度なセットアップ：解析の設定をワークフローとしてリポジトリに置けるが、その保守が増える。既定のセットアップで足りなくなったら移る。
