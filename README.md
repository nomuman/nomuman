# nomuman

iPhoneで筋トレを記録するアプリや、Flutterで動画の色を変えるプラグインを作っています。

## ブラウザで試す

- **[まいにち真言](https://nomuman.github.io/daily-shingon/app/)**　朝に「返事の前に一呼吸おく」などの行いを一つ選び、夜に振り返ります。ゲストの記録はそのブラウザに残ります。
- **[SSR Lab](https://nomuman.github.io/ssr-lab/demo.html#price)**　「契約は見送ります」に、買いたい度合いを表す5段階で **4.23** がつく例です。グラフを押すと、判定に使った基準文を読めます。

## アプリと動画処理

<p align="center">
  <a href="https://github.com/nomuman/rebody"><img src="screens/rebody.png" width="29%" alt="Re:Body で10分の筋トレを選ぶ"></a>&nbsp;
  <a href="https://github.com/nomuman/lut_transformer"><img src="screens/video.png" width="29%" alt="動画の中央に、正方形に切り抜く範囲を表示"></a>&nbsp;
  <a href="https://github.com/nomuman/zoonote"><img src="screens/zoonote.png" width="29%" alt="ZooNote で動物を選んでメモを残す"></a>
</p>

- **[Re:Body](https://github.com/nomuman/rebody)**　2分から始められる筋トレアプリです。サイドプランクの途中で閉じても、[取り組んでいた側と残り時間](https://github.com/nomuman/rebody/blob/main/FutureBody/Store/WorkoutStore.swift)を覚えています。
- **[lut_transformer](https://github.com/nomuman/lut_transformer)**　[8秒の動画](https://github.com/nomuman/lut_transformer/tree/main/example)で、切り抜きと色の変化を比べられます。変換処理は [iOSのCore Image](https://github.com/nomuman/lut_transformer/blob/main/ios/lut_transformer/Sources/lut_transformer/VideoTransformer.swift) と [AndroidのMedia3](https://github.com/nomuman/lut_transformer/blob/main/android/src/main/kotlin/com/example/lut_transformer/VideoTransformer.kt) で実装しました。
- **[ZooNote](https://github.com/nomuman/zoonote)**　動物園の観察メモです。「れっさー 丸太」でレッサーパンダと丸太の記録を探せます。写真の[公開範囲](https://github.com/nomuman/zoonote/blob/main/app/share-form.tsx)は投稿前に選べます。

動画のどこを残すかを波形から選ぶ [Auto Excitement](https://github.com/nomuman/auto-excitement) と、旅行の写真と動画から初案を作る [moment-draft](https://github.com/nomuman/moment-draft) も公開しています。

## 設計とテストの例

- [設計道場](https://github.com/nomuman/design-dojo)　[会議室の予約が30分だけ重なるとき](https://github.com/nomuman/design-dojo/blob/main/src/content/exercises/01-simple-reservation.mdx)、どこで二重予約を防ぐか。
- [qa-grilling](https://github.com/nomuman/qa-grilling)　[動画を送信中に通信が切れたとき](https://github.com/nomuman/qa-grilling/blob/main/examples/video-upload-review.md)、送り直しても投稿は1件のままか。
- [shisaku](https://github.com/nomuman/shisaku)　[読書アプリで5分経ったとき](https://github.com/nomuman/shisaku/blob/main/examples/reading/out/report.md)、読み終えていないページも既読にしていいか。

[CodexからDeepSeek Harnessへ作業を渡す手順](https://github.com/nomuman/codex-dsh-skill)と、実行前後のGitの差分を確認するスクリプトも置いています。
