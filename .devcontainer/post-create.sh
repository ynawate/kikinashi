#!/usr/bin/env bash

# 未定義の変数の参照、途中のコマンドの失敗、パイプの途中の失敗で、すぐに終了
echo "== 1つでも失敗したら止まるようにする =="
set -euo pipefail

# スクリプト自身の場所から、リポジトリ直下を求めてそこへ移動
echo "== リポジトリ直下へ移動 =="
cd "$(dirname "${BASH_SOURCE[0]}")/.."

# 名前付きボリュームのマウント先はrootの所有で作られるので、vscodeユーザで書き込めるように変更
echo "== 名前付きボリュームのマウント先の所有者をvscodeユーザとグループに変える =="
sudo chown vscode:vscode /usr/local/bundle frontend/node_modules

# `rails-new`が生成する構成を参考にして、`postCreateCommand`が`bin/setup --skip-server`を呼ぶ形を踏襲
echo "== バックエンドのセットアップ =="
(cd backend && bin/setup --skip-server)

echo "== フロントエンドのセットアップ =="
(cd frontend && npm ci)
