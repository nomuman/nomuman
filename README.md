**[まいにち真言を開く](https://nomuman.github.io/daily-shingon/app/)**　朝は「玄関で靴をそろえる」などの行いを一つ選び、夜に振り返ります。

<p align="center">
  <a href="https://nomuman.github.io/daily-shingon/app/"><img src="screens/shingon.png" width="30%" alt="まいにち真言を開く。朝の記録へ進むホーム画面"></a>
  <a href="https://github.com/nomuman/zoonote"><img src="screens/zoonote.png" width="30%" alt="ZooNoteでレッサーパンダを見た時刻を記録"></a>
  <a href="https://github.com/nomuman/rebody"><img src="screens/rebody.png" width="30%" alt="Re:Bodyで運動時間を選び、最初の種目を確認"></a>
</p>

- [ZooNote](https://github.com/nomuman/zoonote)　動物園で「見た」を押すと、出会った時刻が残ります。
- [Re:Body](https://github.com/nomuman/rebody)　2分で2種目。中断したら残り時間から再開できます。

### 設計と実験

[設計道場](https://github.com/nomuman/design-dojo)　[会議室](https://github.com/nomuman/design-dojo/blob/main/src/content/exercises/01-simple-reservation.mdx)は10〜11時に予約済み。11時からの予約は通す？

[SSR Lab で試す](https://nomuman.github.io/ssr-lab/demo.html#price)　「月980円なら高いので、契約は見送ります。」なぜ購入意向が **4.23／5** に？

### Flutterで動画編集

[lut_transformer](https://github.com/nomuman/lut_transformer)　[海沿いの電車](https://github.com/nomuman/lut_transformer/tree/main/example)を正方形に切り抜き、夕映えとモノクロで見比べます。

<details>
<summary>コード、テスト、ほかの試作</summary>

- まいにち真言の[記録の保存先](https://github.com/nomuman/daily-shingon#記録の保存先) · ZooNoteの[写真の公開範囲](https://github.com/nomuman/zoonote/blob/main/app/share-form.tsx) · Re:Bodyの[タイマーの復元](https://github.com/nomuman/rebody/blob/main/FutureBody/Store/WorkoutStore.swift)
- [動画を再送したら二重に投稿されるか](https://github.com/nomuman/qa-grilling/blob/main/examples/video-upload-review.md) · [5分タイマーで読みかけのページまで読了になる問題](https://github.com/nomuman/shisaku/blob/main/examples/reading/out/report.md)
- [SSR Labの実験記録](https://github.com/nomuman/ssr-lab/blob/master/README.ja.md)
- 動画の色変換　[iOS](https://github.com/nomuman/lut_transformer/blob/main/ios/lut_transformer/Sources/lut_transformer/VideoTransformer.swift) · [Android](https://github.com/nomuman/lut_transformer/blob/main/android/src/main/kotlin/com/example/lut_transformer/VideoTransformer.kt)
- [Auto Excitement](https://github.com/nomuman/auto-excitement)　波形を見て動画に残す区間を選ぶ
- [moment-draft](https://github.com/nomuman/moment-draft)　旅行の写真や動画を短い一本にまとめる

</details>
