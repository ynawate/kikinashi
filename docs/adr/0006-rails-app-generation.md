# ADR-0006: Railsアプリの生成方針

## Status

Accepted（2026-12-08）

## Context

Rails 8.2は未リリース。
8.1系のバグ修正サポートは2026年10月10日に終了し、2027年10月10日まではセキュリティ修正のみが提供される（[New Rails releases and end of support announcement](https://rubyonrails.org/2025/10/29/new-rails-releases-and-end-of-support-announcement)）。

## Decision

1. バージョンとアプリ名：8.1.4.1。`--name`でアプリ名を`kikinashi`にする。
2. 外す機能：生成後に手で消すのではなく`rails new`のオプションで外す。手で消すとGemfileや設定ファイルに参照が残りやすい。
   - Minitest（`--skip-test`）：テストはRSpecで書く。
   - Jbuilder（`--skip-jbuilder`）：JSONのシリアライザにはAlbaを使う。
   - Kamal・Thruster（`--skip-kamal`、`--skip-thruster`）：デプロイ先はLambda。
   - Action Cable（`--skip-action-cable`）：WebSocketは使わない。
   - Action Mailbox（`--skip-action-mailbox`）：メールの受信は使わない。
   - Action Text（`--skip-action-text`）：リッチテキストは使わない。
   - GitHub Actionsの設定（`--skip-ci`）：CIはリポジトリ直下に書く（ADR-0004）。
   - Solid系（`--skip-solid）`：Solid Cache・Solid Queue・Solid Cableをまとめて外す。ジョブはSQS、WebSocketは使わない。Solid Cacheは必要になったら足す。
4. Dockerfile：生成された`backend/Dockerfile`を、本番用イメージの出発点として残す。
5. Git：`backend/.git`を削除する。残すと親リポジトリで`backend/`の中身を追跡できない（ADR-0004）。

## Consequences

- 生成物がアプリで使うものだけになり、使わない機能の依存や設定が残らない。
- Railsの標準から外れる部分（Minitestの代わりにRSpec、Solid Queueの代わりにSQS）では、Railsガイドの手順や例がそのまま当てはまらない場面がある。
- Solid Cacheが必要になった場合、後から足す作業が要る。
- 8.1系はセキュリティ修正のみなので、8.2が正式にリリースされたら移行を検討する必要がある。その判断は新しいADRに記録する。
- 生成されたDockerfileは`rails new`の既定のままなので、Lambdaで動かすための調整が別途要る。

## Alternatives

- 既定のまま生成し、後から不要なものを消す：生成のコマンドは単純になる。しかし手作業で消した場合は残骸が残る可能性があり、何を外したかも履歴から追いにくい。
