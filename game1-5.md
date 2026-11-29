# 1-5 ランダムと タイマー

### @explicitHints true

## なんども たべたい！ @showdialog

まえの レッスンで つくった ゲームが、もう 入っているよ。

（もし 入って いなかったら、ヒントの 下に ある **「コードを書き換え」** を おすと、おてほんの コードに なるよ）

いまは たべものを 1こ たべたら おしまい。これでは すぐ あきちゃうね。

こんどは、たべものを たべたら **べつの ばしょに また 出てくる** ように しよう。さらに **じかん せいげん** も つけて、ゲームを かんせい させるよ！

## きょうの ミッション @showdialog

🎯 **ミッション：じかん ないに たべものを 5かい たべて、スコアを 5 に しよう**

## けす ブロックを はずそう

``||sprites:otherSprite を破壊する||`` が あると、たべものが きえて しまうので、こんどは つかわないよ。

``||sprites:otherSprite を破壊する||`` を つかんで、**ひだりの ブロック一覧（ツールボックス）の 上に ドロップ** しよう。ブロックが すてられるよ。

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
})
```

## べつの ばしょへ ワープ

``||sprites:スプライト||`` から ``||sprites:otherSprite の位置を x y にする||`` を ドラッグして、``||info:スコアを 1 だけ増やす||`` の **下に** つなげよう。

x を **30**、y を **90** に してみよう。

~hint ブロックの 中が「たべもの」に なっている ときは

▼ を クリックして ``otherSprite`` を えらぼう。

``たべもの`` の ままでも うごくけど、``otherSprite``（さわられた あいて）に しておくと、あとで たべものを ふやしても ちゃんと うごくんだ。

hint~

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(30, 90)
})
```

## あそんでみよう

たべものに さわってみよう。たべものが 左下に ワープしたね！

でも、なんど たべても **いつも おなじ ばしょ** に 出てくる…。どこに 出るか わかっていたら、かんたん すぎるね。

## ランダムって なに？ @showdialog

**ランダム** は「どれに なるか わからない」という いみ。**サイコロ** を ふる みたいな ものだよ。

コンピューターに サイコロを ふって もらって、たべものの ばしょを きめて もらおう！

## ランダムな ばしょ

``||math:計算||`` から ``||math:0 から 10 までのランダムな数字||`` を ドラッグして、**x の 30 の ところ** に はめこもう。

数字を **10 から 150 まで** に かえよう。

もう 1つ ``||math:0 から 10 までのランダムな数字||`` を **y の 90 の ところ** に はめこんで、**10 から 110 まで** に しよう。

~hint どうして 0 から 160 じゃないの？

0 や 160 だと、たべものが がめんの はしっこに 出て、半分 かくれて しまうんだ。

だから 少し 内がわの 10 から 150（よこ）、10 から 110（たて）に しているよ。

hint~

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
})
```

## じかん せいげんを つけよう

``||info:情報||`` から ``||info:10 秒のカウントダウンを開始する||`` を ドラッグして、``||loops(noclick):最初だけ||`` の いちばん下に つなげよう。

数字を **20** に しよう。20びょうで ゲームが おわるよ。

```blocks
scene.setBackgroundColor(7)
let プレイヤー = sprites.create(img`
    . . . . . f f f f f f . . . . .
    . . . f f 5 5 5 5 5 5 f f . . .
    . . f 5 5 5 5 5 5 5 5 5 5 f . .
    . f 5 5 5 5 5 5 5 5 5 5 5 5 f .
    . f 5 5 5 f 5 5 5 5 f 5 5 5 f .
    f 5 5 5 5 f 5 5 5 5 f 5 5 5 5 f
    f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f
    f 5 3 3 5 5 5 5 5 5 5 5 3 3 5 f
    f 5 5 5 5 5 4 4 4 4 5 5 5 5 5 f
    f 5 5 5 5 5 5 4 4 5 5 5 5 5 5 f
    . f 5 5 5 5 5 5 5 5 5 5 5 5 f .
    . f 5 5 5 5 5 5 5 5 5 5 5 5 f .
    . . f 5 5 5 5 5 5 5 5 5 5 f . .
    . . . f f 5 5 5 5 5 5 f f . . .
    . . . . . f f f f f f . . . . .
    . . . . . . . . . . . . . . . .
    `, SpriteKind.Player)
controller.moveSprite(プレイヤー, 200, 200)
プレイヤー.setStayInScreen(true)
let たべもの = sprites.create(img`
    . . . . . . e . . . . .
    . . . . . e 7 7 . . . .
    . . . 2 2 e 2 2 . . . .
    . . 2 2 2 2 2 2 2 2 . .
    . 2 2 1 2 2 2 2 2 2 2 .
    . 2 1 2 2 2 2 2 2 2 2 .
    . 2 2 2 2 2 2 2 2 2 2 .
    . 2 2 2 2 2 2 2 2 2 2 .
    . . 2 2 2 2 2 2 2 2 . .
    . . . 2 2 . . 2 2 . . .
    `, SpriteKind.Food)
たべもの.setPosition(130, 30)
info.startCountdown(20)
```

## ミッションに ちょうせん

ゲームを あそんで、20びょう いないに スコア **5** を めざそう！

**「ミッション クリア！」** が 出たら せいこう。じかんが なくなると **GAME OVER** に なるよ。

~hint むずかしい ときは

ゲームを つくって いるのは きみ！ むずかしさも じぶんで きめられるよ。

- カウントダウンの びょうすうを **ふやす**
- ``||controller:ボタンで動かす||`` の 速度を **大きく** する

ぎゃくに、かんたん すぎたら へらしてみよう。

hint~

## ゲーム かんせい！ @showdialog

キャラを うごかして、たべものを あつめて、じかん ないに スコアを かせぐ ── **これで 1つの ゲームが かんせい** だ！

つぎの レッスンは、この ゲームを **きみの アイデアで かえる** ばんだよ。

```blockconfig.global
let プレイヤー = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    `, SpriteKind.Player)
controller.moveSprite(プレイヤー)
プレイヤー.setStayInScreen(true)
let たべもの = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    `, SpriteKind.Food)
let otherSprite: Sprite = null
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
})
otherSprite.setPosition(0, 0)
```

```template
scene.setBackgroundColor(7)
let プレイヤー = sprites.create(img`
    . . . . . f f f f f f . . . . .
    . . . f f 5 5 5 5 5 5 f f . . .
    . . f 5 5 5 5 5 5 5 5 5 5 f . .
    . f 5 5 5 5 5 5 5 5 5 5 5 5 f .
    . f 5 5 5 f 5 5 5 5 f 5 5 5 f .
    f 5 5 5 5 f 5 5 5 5 f 5 5 5 5 f
    f 5 5 5 5 5 5 5 5 5 5 5 5 5 5 f
    f 5 3 3 5 5 5 5 5 5 5 5 3 3 5 f
    f 5 5 5 5 5 4 4 4 4 5 5 5 5 5 f
    f 5 5 5 5 5 5 4 4 5 5 5 5 5 5 f
    . f 5 5 5 5 5 5 5 5 5 5 5 5 f .
    . f 5 5 5 5 5 5 5 5 5 5 5 5 f .
    . . f 5 5 5 5 5 5 5 5 5 5 f . .
    . . . f f 5 5 5 5 5 5 f f . . .
    . . . . . f f f f f f . . . . .
    . . . . . . . . . . . . . . . .
    `, SpriteKind.Player)
controller.moveSprite(プレイヤー, 200, 200)
プレイヤー.setStayInScreen(true)
let たべもの = sprites.create(img`
    . . . . . . e . . . . .
    . . . . . e 7 7 . . . .
    . . . 2 2 e 2 2 . . . .
    . . 2 2 2 2 2 2 2 2 . .
    . 2 2 1 2 2 2 2 2 2 2 .
    . 2 1 2 2 2 2 2 2 2 2 .
    . 2 2 2 2 2 2 2 2 2 2 .
    . 2 2 2 2 2 2 2 2 2 2 .
    . . 2 2 2 2 2 2 2 2 . .
    . . . 2 2 . . 2 2 . . .
    `, SpriteKind.Food)
たべもの.setPosition(130, 30)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.destroy()
})
```

```customts

checker.start(5)
```
