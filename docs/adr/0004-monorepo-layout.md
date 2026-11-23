# ADR-0004: モノレポ構成を採用する

## Status

Accepted（2026-11-19）

## Context

Kikinashiは、Rails API・React・Terraformのコードと設計ドキュメントで構成される。APIの契約は、RSpec（rswag）から生成したOpenAPIとフロントエンドのTypeScript型の差分をCIで検出して守る。APIとフロントエンドが別のリポジトリだと、どのバージョン同士を突き合わせるかという問題が生じる。

## Decision

1. **最上位ディレクトリ**：`backend/`（Rails APIモード）、`frontend/`（React＋Vite）、`infra/`（Terraform）、`docs/`の4つを置く。各ディレクトリはそれぞれのツールチェーンで自己完結させ、ルートには共通の設定とドキュメントだけを置く。
2. **開発環境**：リポジトリ直下の`.devcontainer/`に1つだけ置く。
3. **CIとDependabot**：リポジトリ直下の`.github/`に集約する。

## Consequences

- 境界をまたぐ変更を1つのPRで原子的に行え、APIと型の食い違いを同じコミット上でCIが検出できる。
- CIを変更されたディレクトリだけで動かす工夫（`paths`フィルタ）が要る。
- Dependabotの設定が複数のエコシステム（Bundler、npm、Terraform、GitHub Actions、Docker）にまたがる（[`directories`](https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference)で対象を指定する）。
- ツールの生成物はリポジトリの直下にいる前提で作られるため、次の後始末が発生する。
  - `backend/.github/`：GitHubが読むのは直下の`.github/`だけなので、直下へ移すか消す。
  - `backend/.devcontainer/`などの開発環境定義：直下の`.devcontainer/`に統合して消す。
  - ネストした`.git`：親リポジトリで中身を追跡できなくなるため消す。

## Alternatives

- **ポリレポ（用途別に3つのリポジトリ）**：CIと依存更新の設定は単純になる。しかし、APIと型の整合をリポジトリ間で保つ仕組み（型の配布、バージョンの突き合わせ）が要り、1人で管理するリポジトリとPRが増える。
