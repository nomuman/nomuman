## ブラウザで試す

[まいにち真言](https://nomuman.github.io/daily-shingon/app/)　朝に「玄関で靴をそろえる」など、今日の行いを一つ選び、夜に振り返ります。[記録の保存先](https://github.com/nomuman/daily-shingon#記録の保存先)

[SSR Lab](https://nomuman.github.io/ssr-lab/demo.html#price)　「月980円なら高いので、契約は見送ります。」という回答に、購入意向 **4.23／5** と出た例です。グラフを押すと採点の根拠をたどれます。[実験記録](https://github.com/nomuman/ssr-lab/blob/master/README.ja.md)

## 記録するアプリ

<p align="center">
  <a href="https://nomuman.github.io/daily-shingon/app/"><img src="screens/shingon.png" width="30%" alt="まいにち真言の朝の記録をブラウザで開く"></a>
  <a href="https://github.com/nomuman/zoonote"><img src="screens/zoonote.png" width="30%" alt="ZooNoteでレッサーパンダを見た時刻を記録した画面"></a>
  <a href="https://github.com/nomuman/rebody"><img src="screens/rebody.png" width="30%" alt="Re:Bodyで運動時間を選び、最初の種目を確認する画面"></a>
</p>

**[ZooNote](https://github.com/nomuman/zoonote)**　木の上で、レッサーパンダはしっぽをどこに置く？　動物ごとに、出会った時刻や気づいたことをメモします。[写真の公開範囲を選ぶ処理](https://github.com/nomuman/zoonote/blob/main/app/share-form.tsx)

**[Re:Body](https://github.com/nomuman/rebody)**　2分あれば2種目を1周。サイドプランクを中断しても、同じ側の残り時間から再開できます。[タイマーの保存処理](https://github.com/nomuman/rebody/blob/main/FutureBody/Store/WorkoutStore.swift)

## 設計とテスト

[設計道場](https://github.com/nomuman/design-dojo) の最初の問題は[会議室の予約](https://github.com/nomuman/design-dojo/blob/main/src/content/exercises/01-simple-reservation.mdx)です。10時から11時までは予約済み。次の人の開始時刻を10時半から15分ずつ動かして、どこで重複を防ぐか考えます。

- [動画投稿の再試行](https://github.com/nomuman/qa-grilling/blob/main/examples/video-upload-review.md)　保存は成功し、返信だけが届かなかったときの二重投稿を防ぐテスト。
- [読書アプリの5分タイマー](https://github.com/nomuman/shisaku/blob/main/examples/reading/out/report.md)　あと2段落で時間切れ。読みかけのページまで読了になる仕様を見直しました。

## 動画の編集

**[lut_transformer](https://github.com/nomuman/lut_transformer)**　Flutterで動画を正方形に切り抜き、色を変えるプラグインです。[海沿いを走る電車の作例](https://github.com/nomuman/lut_transformer/tree/main/example)で、モノクロと夕映えの仕上がりを見比べられます。[iOSの実装](https://github.com/nomuman/lut_transformer/blob/main/ios/lut_transformer/Sources/lut_transformer/VideoTransformer.swift) · [Androidの実装](https://github.com/nomuman/lut_transformer/blob/main/android/src/main/kotlin/com/example/lut_transformer/VideoTransformer.kt)

[Auto Excitement](https://github.com/nomuman/auto-excitement) では波形から残す区間を選びます。[moment-draft](https://github.com/nomuman/moment-draft) は旅行の写真や動画を短い一本にまとめる試作です。
