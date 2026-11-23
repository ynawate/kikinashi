# ADR-0003: マージ方式をスカッシュに限定する

## Status

Accepted（2026-11-19）

## Context

個人開発でも、変更はPRを単位にCIとレビューを通す。mainへのマージがそのまま本番への反映になるため、mainの1コミットをデプロイとロールバックの単位として読める履歴にしたい。

## Decision

1. **マージ方式**：スカッシュマージのみ許可し、マージコミットとリベースマージは無効にする。
2. **ブランチの削除**：マージ後に作業ブランチを自動削除する。
3. **PR必須**：mainへの変更はPR経由に限る（承認数は0）。
4. **直線履歴**：mainにマージコミットを置かない。
5. **署名必須**：mainのコミットに署名を必須にする。
6. **履歴の保護**：mainへの強制pushと、mainの削除を禁止する。

1・2はリポジトリ設定、3〜6はルールセット`main-protection`で実装する（[About merge methods on GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/about-merge-methods-on-github)）。

## Consequences

- mainが「PR1件＝1コミット」の直線になり、`git log`を変更履歴として読め、1コミット単位で戻せる。
- PR内の個々のコミットはmainに残らない（PRの画面には残る）。
- 作業ブランチは再利用せず、マージ後は新しいブランチを切る。

## Alternatives

- **マージコミット**：PR内の履歴を保てるが、mainが分岐して読みにくく、戻す単位も分かりにくい。
- **リベースマージ**：直線履歴になるが、PR内のコミットがすべてmainに載り、1PRを1コミットで戻せない。
