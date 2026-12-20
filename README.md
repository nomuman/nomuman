# nomuman

Flutterで動画の色を変えるプラグインや、筋トレを記録するiOSアプリを作っています。

## アプリと動画処理

- **[lut_transformer](https://github.com/nomuman/lut_transformer)**　色変換表（3D LUT）を動画に適用し、中央を正方形に切り出すFlutterプラグインです。同じ処理を [iOSのCore Image](https://github.com/nomuman/lut_transformer/blob/main/ios/Classes/VideoTransformer.swift) と [AndroidのMedia3](https://github.com/nomuman/lut_transformer/blob/main/android/src/main/kotlin/com/example/lut_transformer/VideoTransformer.kt) で実装しています。
- **[Re:Body](https://github.com/nomuman/rebody)**　使える時間と疲れ具合から今日の筋トレを選び、終えた運動を記録します。忙しい日には2分のメニューもあります。
- **[ZooNote](https://github.com/nomuman/zoonote)**　動物園で気づいたことをブラウザに残すノートです。誰かに見せたい記録は、写真を添えて共有できます。

## 設計で迷ったときに

[**動画の送信中に通信が切れたら、送り直しても投稿は1件のままか。**](https://github.com/nomuman/qa-grilling/blob/main/examples/video-upload-review.md)

[qa-grilling](https://github.com/nomuman/qa-grilling) では、短い仕様から処理の流れを描き、再試行や中断の前後で何を確かめるかを決めます。

[**5分経ったら、読み終わっていないページも既読にしていいか。**](https://github.com/nomuman/shisaku/blob/main/examples/reading/out/report.md)

[shisaku](https://github.com/nomuman/shisaku) で読書アプリを検討した例です。5分の区切りは残し、読了の操作を読者に任せる案を出しました。

実装の一部を別のツールに任せるときは、[codex-dsh-skill](https://github.com/nomuman/codex-dsh-skill) でCodexからDeepSeek Harnessに作業を渡し、実行前後のGitの状態と差分を確認できます。
