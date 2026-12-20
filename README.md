# nomuman

Flutterで動画の色を変えるプラグインや、筋トレを記録するiOSアプリを作っています。

## アプリと動画処理

<p align="center">
  <a href="https://github.com/nomuman/rebody"><img src="screens/rebody.png" width="29%" alt="Re:Body で10分の筋トレを選ぶ"></a>&nbsp;
  <a href="https://github.com/nomuman/lut_transformer"><img src="screens/video.png" width="29%" alt="動画の中央に、正方形に切り抜く範囲を表示"></a>&nbsp;
  <a href="https://github.com/nomuman/zoonote"><img src="screens/zoonote.png" width="29%" alt="ZooNote で動物を選んでメモを残す"></a>
</p>

- **[Re:Body](https://github.com/nomuman/rebody)**　筋トレに使える時間を、2分・10分・15分以上から選びます。途中でアプリを閉じても、[前回の種目から再開](https://github.com/nomuman/rebody/blob/main/FutureBody/Store/WorkoutStore.swift)できます。
- **[lut_transformer](https://github.com/nomuman/lut_transformer)**　動画を正方形に切り抜き、色変換表（3D LUT）で色を変えます。[8秒の動画で変換前後を比較](https://github.com/nomuman/lut_transformer/tree/main/example)できます。変換には[iOSのCore Image](https://github.com/nomuman/lut_transformer/blob/main/ios/lut_transformer/Sources/lut_transformer/VideoTransformer.swift)と[AndroidのMedia3](https://github.com/nomuman/lut_transformer/blob/main/android/src/main/kotlin/com/example/lut_transformer/VideoTransformer.kt)を使っています。
- **[ZooNote](https://github.com/nomuman/zoonote)**　動物園で気づいたことを、来園日と動物ごとにブラウザに残します。写真を添えた投稿は、送信前に[リンク限定か全体公開かを確認](https://github.com/nomuman/zoonote/blob/main/app/share-form.tsx)できます。

## 設計で迷ったときに

[**動画の送信中に通信が切れたら、送り直しても投稿は1件のままか。**](https://github.com/nomuman/qa-grilling/blob/main/examples/video-upload-review.md)

[qa-grilling](https://github.com/nomuman/qa-grilling) では、短い仕様から処理の流れを描き、再試行や中断の前後で何を確かめるかを決めます。

[**5分経ったら、読み終わっていないページも既読にしていいか。**](https://github.com/nomuman/shisaku/blob/main/examples/reading/out/report.md)

[shisaku](https://github.com/nomuman/shisaku) で読書アプリを検討した例です。5分の区切りは残し、読了の操作を読者に任せる案を出しました。

実装の一部を別のツールに任せるときは、[codex-dsh-skill](https://github.com/nomuman/codex-dsh-skill) でCodexからDeepSeek Harnessに作業を渡し、実行前後のGitの状態と差分を確認できます。
