# ADR-0001: 設計判断をADRで記録する

## Status

Accepted（2026-11-19）

## Context

Kikinashiでは、実行基盤やデータベースなど、後から変えるとコストが大きい判断が続く。理由が残っていないと、見直す際に前提が今も有効か判断できない（[Michael Nygard「Documenting Architecture Decisions」](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)）。公開リポジトリのため、記録するのは判断と理由だけとする。

## Decision

Nygard形式をもとにしたADRで設計判断を記録する。このADRをひな形とする。

1. **対象**：後から変えるとコストが大きい判断に限る。小さな選択はPRレビューで扱う。
2. **置き場所**：`docs/adr/`に1判断1ファイル。ファイル一覧を索引とする。
3. **ファイル名**：`NNNN-title-in-kebab-case.md`。`NNNN`は`0001`からの連番（再利用しない）。
4. **見出し**：H1は「`ADR-NNNN: 題名`」。H2は`Status`（状態と日付）、`Context`（状況と制約）、`Decision`（決めたこと）、`Consequences`（得るものと代償）、`Alternatives`（代替案と不採用の理由）の順。見出しは英語、本文は日本語。
5. **Status**：`Proposed`／`Accepted`／`Superseded by ADR-NNNN`（後継へリンク）。
6. **書き換えない**：`Accepted`後は本文を変えず、新しいADRで置き換え、旧ADRは`Status`だけ更新する。誤字・リンク修正は可（[Microsoft Learn「Architecture decision record」](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record)）。
7. **PRに含める**：判断を実装する変更と同じPRに含める。
8. **書かないもの**：個人情報・秘密情報。

## Consequences

- 判断がコードと同じ履歴に残り、レビューされる。
- 見直す際に当時の前提と代償を確認でき、判断の変遷も追える。
- 判断のたびに文書を書く手間が増える。
- ADRは当時の記録であり、現在の構成はREADMEで示す。読む際は先に`Status`を確認する。

## Alternatives

- **README・GitHub Wiki**：READMEは経緯を積むと肥大化し、WikiはPRでレビューできない。
- **[MADR](https://adr.github.io/madr/)**：比較を丁寧に残せるが、1人で書き続けるには節が多い。Nygard形式に`Alternatives`を加え、不足すれば移行を検討する。
