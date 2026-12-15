<!--
参考: [rails/.github/pull_request_template.md at main · rails/rails](
https://github.com/rails/rails/blob/main/.github/pull_request_template.md)
-->

### 動機・背景

<!--
この Pull Request をマージする必要がある理由を書いてください。どんなバグを直しましたか？ どんな機能を追加しましたか？ なぜ重要ですか？
特定のIssueを修正する場合は、「Fixes #ISSUE」（Issue番号に置き換え、かぎ括弧は外す）を含めると、そのIssueがこのPRにリンクされます。
-->

この Pull Request を作成した理由：[REPLACE ME]

### 詳細

<!-- この Pull Request で何を変更したかを書いてください。 -->

この Pull Request で変更すること：[REPLACE ME]

### 補足情報

<!-- ベンチマーク、他のリポジトリへの参照、代替の解決策などの補足情報を書いてください。 -->

### チェックリスト

PRを提出する前に、次の項目にチェックが付いていることを確認してください：

- [ ] `backend`で`bin/ci`が通る。
- [ ] `frontend`で`npm run lint`、`npm run format:check`、`npm run typecheck`、`npm test`、`npm run build`が通る。
- [ ] ワークフローを変えた場合は、actionlintが通り、`gh actions-lock`でロックファイルを更新した。
- [ ] 設計判断を変えた場合は、ADRを追加・更新した。
