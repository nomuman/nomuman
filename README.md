# nomuman

モバイルアプリ・Webアプリと、AIを使った開発ツールを作っています。
日々の行動を支えるアプリ、動画の処理、開発や調査を進めるための仕組みに取り組んでいます。

## 主なプロジェクト

アプリの実装、ネイティブ処理との連携、AIエージェント向けのツールを公開しています。各リポジトリのREADMEに、実装している機能と未確認の範囲を記載しています。

| プロジェクト | 内容 | 主な技術・取り組み |
|---|---|---|
| [Re:Body](https://github.com/nomuman/rebody) | 短い筋トレを始め、運動を記録するiOSアプリ | SwiftUI、Firebase同期、端末内AIコーチ |
| [lut_transformer](https://github.com/nomuman/lut_transformer) | 動画に3D LUTの色変換を適用するFlutterプラグイン | Dart・Kotlin・Swift、Media3、AVFoundation・Core Image |
| [ZooNote](https://github.com/nomuman/zoonote) | 動物園の訪問を記録し、写真とノートを共有するWebアプリ | React・TypeScript、認証、Cloudflare D1・R2 |
| [codex-dsh-skill](https://github.com/nomuman/codex-dsh-skill) | CodexからDeepSeek Harnessへ開発作業を委任するスキルと実行プログラム | Node.js、終了判定、差分とテストを確認する手順 |
| [qa-grilling](https://github.com/nomuman/qa-grilling) | 実装前の仕様・設計をレビューするAIスキル | リスク分析、受け入れ条件、評価シナリオと検証記録 |
| [imozuru-codex](https://github.com/nomuman/imozuru-codex) | 原文までたどる調査スキルのCodex向けフォーク | Python、資料の収集、引用の照合、レポート・ダッシュボード |

imozuru-codexは [MaryCache/imozuru](https://github.com/MaryCache/imozuru) を移植したものです。元の調査手順とスクリプトを引き継ぎ、Codex向けの導入・呼び出し・自動保存の仕組みを整えています。

## 開発で重視していること

- 誰が何に使うかを決め、仕様と画面を具体的にすること
- 外部サービス、端末内の処理、保存するデータの役割を分けること
- AIに依頼した作業も、実際の変更差分と必要なテストで確かめること
- 実装済み・検証済み・未確認を分けて記録すること

## 使用している技術

モバイルはSwift / SwiftUI、Flutter / Dart、Kotlin。WebはReact / TypeScript、データ保存や連携にはFirebaseとCloudflareを使っています。AI向けの開発ツールではNode.jsとPythonを使用しています。

公開コードは [Repositories](https://github.com/nomuman?tab=repositories) にまとめています。
