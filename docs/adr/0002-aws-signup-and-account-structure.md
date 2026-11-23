# ADR-0002: AWSのサインアップ方式とアカウント構成

## Status

Accepted（2026-11-19）

## Context

2026年9月から、AWSのサインアップは「Sign up for AWS (new)」と「Sign up for AWS (advanced)」の2系統になった（[Compare sign-up options](https://docs.aws.amazon.com/accounts/latest/reference/sign-up-for-aws.html)）。サインアップ方式は後から変えられず、ワークロードを置くアカウントの変更は作り直しに近い。

## Decision

1. **サインアップ**：「Sign up for AWS (advanced)」を有料プランで使う。
2. **アカウント構成**：AWS Organizationsの管理アカウントと、本番用のメンバーアカウント`kikinashi-prod`に分ける。Kikinashiのリソースはすべて`kikinashi-prod`に置き、管理アカウントには組織・請求・ID管理以外を置かない（[Best practices for the management account](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_best-practices_mgmt-acct.html)）。
3. **認証**：IAM Identity Center（組織インスタンス、東京リージョン）を使い、人もCLIも一時的な認証情報だけで操作する。ルートユーザは日常では使わず、メンバーアカウントのルート認証情報は集中管理で持たせない。

## Consequences

- 東京リージョンで、IAM・Organizations・Identity CenterをTerraformと自分の設定で管理できる。
- SCPは管理アカウントに効かないため、本番をメンバーアカウントに置くことで組織のガードレールで守れる。ステージングも同じ形でアカウントを足せる。
- アカウントが2つになる。請求は管理アカウントに集約されるため、AWS Budgetsは管理アカウントで見る。
- 「Sign up for AWS (new)」の月額支出上限は使えないため、費用はBudgetsの通知で監視する。

## Alternatives

- **Sign up for AWS (new)**：既存のIDで登録でき、支出上限を設定できる。しかしリージョンが連絡先の国で決まり（アジア太平洋はシドニー）、組織のポリシーとIAM Identity CenterをAWSが管理するため、東京リージョンと自前構築の前提を満たせない。
- **単一アカウント**：構成は最も単純だが、そのアカウントが管理アカウントになりSCPで守れない。後から分けると、ARN・OIDCの信頼ポリシー・データなどアカウントIDに紐付くものをすべて移すことになる。
