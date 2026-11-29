# Kikinashi

ドラムのリズムパターンMIDIを登録し、グリッドで入力したパターンとの類似度順に検索できるWebアプリです。

## リポジトリ構成

| パス | 役割 |
| --- | --- |
| `backend/` | Rails（APIモード）によるAPIサーバ |
| `frontend/` | React＋TypeScript（Vite）による画面 |
| `infra/` | AWSの本番環境を定義するTerraform |
| `docs/` | ADR（設計判断の記録）などの設計ドキュメント |
| `.devcontainer/` | 開発環境の定義（開発用コンテナ・PostgreSQL・Mailpit） |

## ドキュメント

- [ADR](docs/adr/)：設計判断とその理由の記録

## 開発環境

ローカルの開発環境は、Dev Container（`.devcontainer/`）で起動します。ホストにRubyやNode.jsは入れません。

### 前提

- Docker Desktop
- Visual Studio Code
- Dev Containers拡張（`ms-vscode-remote.remote-containers`）

### 起動

ホストのターミナルで実行します。

```sh
git clone git@github.com:ynawate/kikinashi.git
cd kikinashi
code .
```

VS Codeが開いたら、コマンドパレットで「Dev Containers: Reopen in Container」を実行します。

初回はイメージのビルドに数分かかります。VS Codeの左下に`開発コンテナー: Kikinashi`と表示されれば起動完了です。コンテナ内のワークスペースは`/workspaces/kikinashi`です。

### サービスとポート

| サービス | 内容 | ホストからの利用 |
| --- | --- | --- |
| `app` | 開発用コンテナ（VS Codeが接続する） | 3000（Rails API）、5173（Vite）を転送 |
| `db` | PostgreSQL 17 | 転送なし。コンテナ内のターミナルで`psql`を引数なしで実行すると接続できる |
| `mail` | Mailpit | 8025（Mailpitの画面）を転送。SMTPはコンテナ内から`mail:1025` |

ポートはComposeの`ports`ではなく、VS Codeのポート転送（`forwardPorts`）で公開しています。VS Codeの「ポート」ビューの「転送されたアドレス」を開いてください。

### 設定を変えたとき

`.devcontainer/`のファイルを変えたら、コマンドパレットで「Dev Containers: Rebuild Container」を実行します。再ビルドしても名前付きボリューム（DBのデータ、`bundle`、`node_modules`）は残ります。

### DBを初期化したいとき

Dev ContainerのVS Codeウィンドウを閉じてから、ホストのリポジトリ直下で実行します。

```sh
docker compose -f .devcontainer/compose.yaml down
docker volume rm kikinashi_postgres-data
```

`bundle`と`node_modules`も含めてすべて消す場合は、`docker compose -f .devcontainer/compose.yaml down -v`を実行します。次に開いたときに空の状態から作り直されます。
