# ADR-0008: CIの構成

## Status

Accepted（2026-12-15）

## Context

mainへのマージがそのまま本番への反映になる予定のため（ADR-0003）、検査を通らない変更はマージできないようにする。

## Decision

1. GitHub Actions の`ci.yml`で、検査を複数のジョブに分けて実行する。`ci.yml`のうち必須のチェックにするのは、結果をまとめる`ci-results`だけとする。ジョブを足してもルールセットを変えずに済む。
2. `paths`フィルタは使わず、どのPRでもCIを動かす（ADR-0004の想定から変更）。絞り込むと、対象外のファイルだけを変えたPRでは`ci-results`が報告されず、マージできなくなるため（[Troubleshooting required status checks](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks)）。
3. ジョブは`rails new`が生成する`ci.yml`に倣って書く（ランナーは`ubuntu-latest`）。
4. CIでは Dev Container を使わず、setup-rubyとsetup-nodeで環境を作る。`rails new`が生成する`ci.yml`がsetup-rubyを使用するため。

## Consequences

- 変更と無関係なジョブも毎回動く。
- コードを変えていなくても失敗することがある。`bin/brakeman`はBrakemanの新しい版が出ると失敗し、`ubuntu-latest`はGitHubが新しい版へ移す。
- Node.jsの版を上げるときは、`devcontainer.json`と`ci.yml`の両方を直す。

## Alternatives

- `bin/ci`を1つのジョブで実行する：手元と一致させやすいが、何が失敗したかがチェックの一覧で分からない。
- `devcontainers/ci`で Dev Container を再現する：環境の差は小さいが、ジョブが重くなる。
