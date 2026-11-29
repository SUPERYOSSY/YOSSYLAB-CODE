# 1-4 さわったら スコア

### @explicitHints true

## 「〜したとき」の ブロック @showdialog

まえの レッスンで つくった ゲームが、もう 入っているよ。

（もし 入って いなかったら、ヒントの 下に ある **「コードを書き換え」** を おすと、おてほんの コードに なるよ）

いままで つかった ブロックは、ぜんぶ ``||loops(noclick):最初だけ||`` の 中。ゲームが **はじまった ときに 1回だけ** うごく ブロックだったね。

こんどは、**「キャラが たべものに さわった とき」** に うごく ブロックを つかうよ。

このように「〜したとき」に うごく しくみを **イベント** と いうんだ。

## きょうの ミッション @showdialog

🎯 **ミッション：キャラで たべものを たべよう。たべたら たべものが きえて、スコアが 1 ふえる ように しよう**

## さわったとき ブロック

``||sprites:スプライト||`` から ``||sprites:Player タイプの sprite が Food タイプのスプライト otherSprite と重なった時||`` を ドラッグして、**あいている ところ** に おこう。

⚠️ ``||loops(noclick):最初だけ||`` の 中には 入れないよ。この ブロックは ひとりで おいておく ブロックなんだ。

~hint タイプを たしかめよう

ブロックの 中の タイプが、

- 1つめ … **Player**（キャラ）
- 2つめ … **Food**（たべもの）

に なっているか 見てね。ちがって いたら ▼ を クリックして えらびなおそう。

hint~

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
})
```

## スコアを ふやそう

``||info:情報||`` から ``||info:スコアを 1 だけ増やす||`` を ドラッグして、``||sprites:重なった時||`` ブロックの **中に** 入れよう。

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
})
```

## さわってみよう

キャラを うごかして、たべものに さわってみよう。

がめんの 右上に **スコア** が 出たね。…でも、さわっている あいだ ずっと **どんどん ふえて しまう！**

これは「さわっている あいだ ずっと」イベントが うごき つづけて いるから なんだ。

たべたら たべものが **きえる** ように すれば いいね。

## たべものを けそう

``||sprites:スプライト||`` から ``||sprites:otherSprite を破壊する||`` を ドラッグして、``||info:スコアを 1 だけ増やす||`` の **下に** つなげよう。

~hint 「otherSprite（アザースプライト）」って なに？

``||sprites:重なった時||`` ブロックの 中では、

- **sprite** … さわった ほう（キャラ）
- **otherSprite** … さわられた あいて（たべもの）

という いみ だよ。だから「otherSprite を 破壊する」は「さわった たべものを けす」と いう いみに なるんだ。

ブロックの 中が ``otherSprite`` に なっていない ときは、▼ を クリックして えらぼう。

hint~

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.destroy()
})
```

## ミッションに ちょうせん

もう一度 たべものに さわってみよう。

たべものが きえて、スコアが **1** に なったら… **「ミッション クリア！」** が 出るよ！

~hint 「ミッション クリア！」が 出ない ときは

- ``||sprites:重なった時||`` の タイプは **Player** と **Food** に なっている？
- ``||sprites:otherSprite を破壊する||`` の 中は ``otherSprite`` に なっている？ ``プレイヤー`` だと キャラが きえちゃうよ

hint~

## できたね！ @showdialog

「さわったら スコアが ふえる」── これで ゲームの しくみが できたね！

でも たべものが 1こ だけだと、すぐ おわって しまう…。

つぎの レッスンでは、たべものが **なんども あらわれる** ように して、**じかん せいげん** も つけるよ。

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
otherSprite.destroy()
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
```

```customts

checker.start(4)
```
