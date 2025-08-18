# @torico-tokyo/markdown-lint

TORICO社内共通のMarkdown Lint設定パッケージです。  
markdownlint-cli2とtextlintの設定を含み、統一されたMarkdownドキュメントの品質を保証します。

## 特徴

- **markdownlint-cli2**: Markdownの構文とスタイルをチェック
- **textlint**: 日本語の文章校正と技術文書向けのルール
- **prh**: 表記ゆれの自動修正
- **GitHub Packages**: 社内での配布と管理

## インストール

### 1. GitHub Packagesの認証設定

プロジェクトのルートディレクトリに`.npmrc`ファイルを作成する。

```bash
@torico-tokyo:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

`YOUR_GITHUB_TOKEN`には、`read:packages`権限を持つGitHub Personal Access Tokenを設定してください。

### 2. パッケージのインストール

```bash
npm install --save-dev @torico-tokyo/markdown-lint
```

## 使用方法

### 1. 設定ファイルを自動コピー

プロジェクトのルートディレクトリに設定ファイルをコピー。

```javascript
// setup-lint.js
const markdownLint = require('@torico-tokyo/markdown-lint');

// 設定ファイルをプロジェクトルートにコピー
markdownLint.copyConfigs('./', { overwrite: false });
```

```bash
node setup-lint.js
```

### 2. package.jsonにスクリプトを追加

```json
{
  "scripts": {
    "lint": "npm run lint:markdownlint && npm run lint:textlint",
    "lint:markdownlint": "markdownlint-cli2 '**/*.md' '#node_modules'",
    "lint:textlint": "textlint '**/*.md'",
    "lint:fix": "npm run lint:markdownlint:fix && npm run lint:textlint:fix",
    "lint:markdownlint:fix": "markdownlint-cli2 '**/*.md' '#node_modules' --fix",
    "lint:textlint:fix": "textlint '**/*.md' --fix"
  }
}
```

### 3. 直接設定ファイルを参照

既存の設定ファイルがある場合、このパッケージの設定を継承できます。

```javascript
// .markdownlint.js
const markdownLint = require('@torico-tokyo/markdown-lint');
const yaml = require('js-yaml');
const fs = require('fs');

const baseConfig = yaml.load(
  fs.readFileSync(markdownLint.markdownlintConfig, 'utf8')
);

module.exports = {
  ...baseConfig,
  // カスタム設定をここに追加
};
```

## コマンド

### Lintの実行

```bash
# すべてのMarkdownファイルをチェック
npm run lint

# markdownlintのみ実行
npm run lint:markdownlint

# textlintのみ実行
npm run lint:textlint
```

### 自動修正

```bash
# 修正可能な問題をすべて自動修正
npm run lint:fix

# markdownlintの自動修正のみ
npm run lint:markdownlint:fix

# textlintの自動修正のみ
npm run lint:textlint:fix
```

## 設定内容

### markdownlint

- 行の長さ: 120文字まで
- 見出しスタイル: ATX形式（`#`を使用）
- リストスタイル: ダッシュ（`-`）を使用
- コードブロック: フェンス形式（` ``` `）を使用
- 強調: アスタリスク（`*`）を使用

### textlint

- **技術文書向けルール**: 文の長さ、読点の数、漢字の連続など
- **日本語スペーシング**: 全角・半角文字間のスペース調整
- **技術用語の統一**: JavaScript、GitHub、APIなどの表記統一
- **表記ゆれチェック**: prh.ymlによる表記の統一

### prh設定

- 技術用語の統一（例: インタフェース、サーバー、ユーザー）
- 日本語表現の統一（例: できる、すべて、および）
- ビジネス用語の統一（例: お客様、問い合わせ、見積もり）

## カスタマイズ

各設定ファイルは、プロジェクトの要件に応じてカスタマイズができる。

- `.markdownlint.yaml`: Markdownlintのルール設定
- `.markdownlint-cli2.yaml`: ファイルのグロブパターンと除外設定
- `.textlintrc.json`: textlintのルール設定
- `prh.yml`: 表記ゆれのルール定義

## トラブルシューティング

### インストールエラー

GitHub Packagesの認証が正しく設定されているか確認する。

```bash
npm whoami --registry=https://npm.pkg.github.com
```

## ライセンス

MIT License
