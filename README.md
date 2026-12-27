I build agent skills for Claude Code & Codex, and small apps. Start here:

- [design-urawaza](https://github.com/nomuman/design-urawaza) — the last 10% of design: optical alignment and interaction moves. `npx skills add nomuman/design-urawaza`
- [non-designer-design](https://github.com/nomuman/non-designer-design) — design procedure and a 120-item checklist for non-designers. `npx skills add nomuman/non-designer-design`
- [punchline-first](https://github.com/nomuman/punchline-first) — documents that state the decision first. `npx skills add nomuman/punchline-first`

Claude Code / Codex向けのスキルと、小さなアプリを作っています。柴犬が好きです。

---

### どちらの入口も、購入率が上がった。店全体では？
**Both doors got better. Did the shop?**

| 買った人 / 来店者 · Buyers / visitors | 先週 · Last week | 今週 · This week |
| --- | ---: | ---: |
| 表口 · Front | 16 / 80 | 5 / 20 |
| 裏口 · Back | 1 / 20 | 8 / 80 |

[20人ずつ入口を替えてみる · Download Two Doors](https://github.com/nomuman/nomuman/raw/refs/heads/main/doors.html)　保存してブラウザで開けます。Works offline.

<details>
<summary>先に予想して、レジを開ける · Open the till</summary>

**17 → 13.** 表口は20%から25%、裏口も5%から10%。でも、裏口から来る人がぐっと増えた。

先週と同じ80人と20人なら、今週の率で **20＋2＝22人**。この差を見落とすと、せっかく良くなった入口を作り直すかもしれない。

Each entrance gained five percentage points. More people used the entrance with the lower rate. With last week's split, the new rates would give 22 buyers.

[自分のデータで同じ計算をする · Try your own data](https://github.com/nomuman/seo-agent-team#readme)

</details>

小さな実験を作っています。ひとつ条件を変えると、見えていたものが変わる。

- [基準の一文を抜くだけで、二人の順位が逆転する？ · Try the flip](https://nomuman.github.io/ssr-lab/demo.html#flip)　分布の偏り T を10から1に変えて、もう一度。Try the same example with T set to 1 instead of 10.
- [名前を隠して思い出す · Recall a term](https://nomuman.github.io/daily-shingon/app/)　用語集 → 説明から用語を思い出す · Glossary → Recall a term from its meaning

### 一枚持って帰る · Take one home

下の左列はHTMLです。保存してブラウザで開けます。右列は作り方。
Save a file on the left and open it in a browser. No account or server needed.

| 試す · Save HTML | 読む · Source |
| --- | --- |
| [犬と同じ場所で立ち止まる？ · Walk the dog](https://github.com/nomuman/tsukurikata/raw/refs/heads/main/examples/walk.html) | [七日間の地図](https://github.com/nomuman/tsukurikata) |
| [答えからお題を当てる · Guess the prompt](https://github.com/nomuman/oogiri-lab/raw/refs/heads/main/practice/workbook.html) | [大喜利の練習帳](https://github.com/nomuman/oogiri-lab) |
| [三角形を目で真ん中へ · Centre a triangle](https://github.com/nomuman/design-urawaza/raw/refs/heads/master/examples/play-button.html) | [SVGを持ち帰る](https://github.com/nomuman/design-urawaza) |
| [3秒で何が残る？ · Test a slide](https://github.com/nomuman/non-designer-design/raw/refs/heads/master/skills/non-designer-design/tools/glance.html) | [読み手に聞く](https://github.com/nomuman/non-designer-design) |
| [本屋で六日働く · Six shifts at a bookshop](https://github.com/nomuman/imperfection-and-taste/raw/refs/heads/main/experiments/second-shift.html) | [好みと作業の差](https://github.com/nomuman/imperfection-and-taste) |
| [列車か海か、一色だけ · Keep one colour](https://github.com/nomuman/lut_transformer/raw/refs/heads/main/tools/keep-color.html) | [色の表を作る](https://github.com/nomuman/lut_transformer) |
| [残したい6秒を選ぶ · Frame six seconds](https://github.com/nomuman/moment-draft/raw/refs/heads/main/seconds.html) | [静止画の比較と動画の編集](https://github.com/nomuman/moment-draft) |

**一つの旅を二人で編集する · Edit a trip together**

[海辺の列車の動画を保存 · Save the train clip](https://github.com/nomuman/auto-excitement/raw/refs/heads/main/static/scene.mp4)。一人目は上の「残したい6秒」で3枚をPNGに。二人目はその画像を「一色だけ」で開く。二人が選んだのは、同じ瞬間の色だろうか。

Save the train clip above. One person picks a moment in **Frame six seconds**. The other opens the PNG under **Try a still** in **Keep one colour**. Which part of the trip did each of you see?

### 日々の記録 · Small rituals

<p align="center">
  <a href="https://nomuman.github.io/daily-shingon/app/"><img src="screens/shingon.png" width="30%" alt="まいにち真言を開く。朝の記録へ進むホーム画面"></a>
  <a href="https://github.com/nomuman/zoonote"><img src="screens/zoonote.png" width="30%" alt="ZooNoteでレッサーパンダを見た時刻を記録"></a>
  <a href="https://github.com/nomuman/rebody"><img src="screens/rebody.png" width="30%" alt="Re:Bodyで運動時間を選び、最初の種目を確認"></a>
</p>

[まいにち真言](https://github.com/nomuman/daily-shingon) · [どちらのメモを先に書いた？ ZooNote](https://github.com/nomuman/zoonote) · [残りの運動だけメモにする Re:Body](https://github.com/nomuman/rebody)

<details>
<summary>予想を裏切るテスト · Try to prove yourself wrong</summary>

- [二人とも空きを確認したら？ · Double booking](https://github.com/nomuman/design-dojo)
- [投稿が一件でも再送に失敗している？ · Test a retry](https://github.com/nomuman/qa-grilling)
- [正常終了でも予定外の変更がある？ · Check a delegated diff](https://github.com/nomuman/codex-dsh-skill)
- [同じ返事から違う結果を予想している？ · Compare two predictions](https://github.com/nomuman/emotional-world-model-skill)
- [読み手の一人だけ置き去りにした？ · Compare two drafts](https://github.com/nomuman/punchline-first)
- [一人欠席したら評価は変わる？ · Remove a vote](https://github.com/nomuman/shisaku)
- [一つの論文がなくなったら？ · Remove a citation](https://github.com/nomuman/imozuru-codex)
- [どの一文が順位を変えた？ · Inspect the scores](https://github.com/nomuman/ssr-lab)

</details>

<details>
<summary>手元で遊べるフォーク · Local projects</summary>

[静かな一秒も残す · Auto Excitement](https://github.com/nomuman/auto-excitement) · [キーボードを交代する · I/O Pinball](https://github.com/nomuman/pinball)

</details>
