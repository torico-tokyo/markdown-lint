# CLAUDE.md

このファイルは、Claude Code (claude.ai/code) がこのリポジトリのコードを扱う際のガイダンスを提供します。

> 共通指示事項は ~/.claude/CLAUDE.md を参照

## プロジェクト概要

TORICO社内共通のMarkdown Lint設定パッケージ。markdownlint-cli2とtextlintを組み合わせた包括的なMarkdown品質チェックツール。

## 技術スタック

- **Node.js**: v18以上推奨
- **markdownlint-cli2**: Markdown構文チェック
- **textlint**: 日本語文章校正
- **GitHub Packages**: パッケージ配布

## アーキテクチャ

### ディレクトリ構造

```
.
├── .github/workflows/    # GitHub Actions設定
├── .markdownlint.yaml    # markdownlintルール設定
├── .markdownlint-cli2.yaml # CLI設定
├── .textlintrc.json      # textlintルール設定
├── prh.yml              # 表記ゆれ定義
├── index.js             # メインエントリーポイント
├── package.json         # パッケージ定義
└── README.md           # ドキュメント
```

### 主要コンポーネント

1. **設定ファイル群**: 各linterの設定を定義
2. **index.js**: 設定ファイルのパスエクスポートとヘルパー関数提供
3. **GitHub Actions**: 自動パブリッシュワークフロー

## 開発コマンド

```bash
# 依存関係のインストール
npm install

# Lintの実行
npm run lint                    # すべてのlintを実行
npm run lint:markdownlint       # markdownlintのみ
npm run lint:textlint           # textlintのみ

# 自動修正
npm run lint:fix                # すべて修正
npm run lint:markdownlint:fix   # markdownlint修正
npm run lint:textlint:fix       # textlint修正

# パッケージの公開（GitHub Actions経由で自動実行）
npm publish
```

## 環境設定

### 必要な環境変数

- `GITHUB_TOKEN`: GitHub Packages公開用（CI/CDで使用）

### 設定ファイル

- `.npmrc`: GitHub Packagesレジストリ設定
- `.github/workflows/publish.yml`: 自動公開設定

## パッケージ更新時の注意事項

1. **バージョン更新**: package.jsonのversionを更新
2. **破壊的変更**: メジャーバージョンを上げる
3. **機能追加**: マイナーバージョンを上げる
4. **バグ修正**: パッチバージョンを上げる

## textlint設定の修正について

`.textlintrc.json`が外部から変更された場合、その設定を尊重する。現在の設定:
- `preset-japanese`: 基本的な日本語ルール
- `preset-ja-technical-writing`: 技術文書向けルール
- `spellcheck-tech-word`: 技術用語のスペルチェック

## テスト方法

1. サンプルMarkdownファイルを作成
2. `npm run lint`でエラーチェック
3. `npm run lint:fix`で自動修正確認

## よくある質問

### Q: 新しいルールを追加したい
A: 対応する設定ファイル（.markdownlint.yaml、.textlintrc.json、prh.yml）を編集

### Q: 特定のファイルを除外したい
A: .markdownlint-cli2.yamlのignoresセクションに追加

### Q: パッケージが見つからない
A: .npmrcとGitHub Personal Access Tokenの設定を確認

## コミットメッセージ規約

```
feat: 新機能追加
fix: バグ修正
docs: ドキュメント更新
style: コードスタイル変更
refactor: リファクタリング
test: テスト追加・修正
chore: ビルド・設定変更
```