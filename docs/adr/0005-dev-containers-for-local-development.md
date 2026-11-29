# ADR-0005: 開発環境をDev Containersで統一する

## Status

Accepted（2026-11-28）

## Context

`git clone`してから1コマンドで開発環境が立ち上がる状態にしたい。ローカルはアプリ・DB・メールの3サービスで構成する。ホストにはRubyやNode.jsなどの言語環境を入れない。

## Decision

Rails公式（`rails new --devcontainer`）の構成を踏襲し、リポジトリ直下の`.devcontainer/`（`Dockerfile`・`compose.yaml`・`devcontainer.json`）に1つだけ置く。

1. サービス：`app`（開発用）、`db`（`postgres:17`）、`mail`（`axllent/mailpit:v1.34`）。PostgreSQLは本番とメジャーを合わせる。
2. ベースイメージ：`ghcr.io/rails/devcontainer/images/ruby:4.0.9`（暫定）。4.0.10はアーキテクチャ別のタグしかなく統合タグが未公開のため、arm64専用タグは使わない。統合タグの公開後、`rails new`の前に4.0.10へ上げる。
3. Feature：Node.js（26）とpostgres-client（17）のみ。`gh`はホストで使う。
4. マウントとボリューム：リポジトリ直下だけを`/workspaces/kikinashi`へバインドマウントする。`postgres-data`・`bundle`・`frontend-node-modules`は名前付きボリュームにする。
5. 環境変数：DB接続はlibpq標準の`PGHOST`・`PGUSER`・`PGPASSWORD`で渡す（公式の`DB_HOST`は使わない）。`BUNDLE_PATH`は本番と同じ`/usr/local/bundle`。`docker compose`単体でも使えるよう`compose.yaml`に書く。
6. ポート：Composeの`ports`は使わず、`forwardPorts`で3000・5173・`mail:8025`だけを転送する。DBは転送しない。
7. VS Code拡張：Ruby LSP・ESLint・Prettier・EditorConfigをコンテナ側に指定する。
8. ロックファイルをコミットし、Featureのバージョンとダイジェストを固定する。

## Consequences

- 誰がいつ作っても同じ環境になり、ホストを汚さない。
- 初回ビルドに数分かかる。
- Docker DesktopとVS Code（Dev Containers）に依存する。Docker Desktopは個人利用なら無償（[ライセンス条件](https://docs.docker.com/subscription/desktop-license/)）。
- FeatureはDev Containersのビルド時に上乗せされるため、`docker compose`単体で起動した`app`には入らない。
- Rubyはmiseのシェル連携でPATHに入るため、シェルを通さない実行（`docker compose exec`）では`bash -ic`を挟むかPATHの追加が要る。
- 全員とCIが同じ版を使える。但し、ロックファイルはベースイメージのタグを固定しない。

## Alternatives

- Macにmiseで直接入れる：起動は速いが、ホストを汚し、PostgreSQLとメールサーバを別に用意する必要があり、再現性も保てない。
- Rails公式の生成物を`backend/`でそのまま使う：`backend/.devcontainer/`に生成され、Node.jsも入らないため、モノレポ全体の開発環境にならない。
