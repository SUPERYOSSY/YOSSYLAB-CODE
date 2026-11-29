# 2-2 ぶつかったら ライフが へる

### @explicitHints true

## ライフを つかおう @showdialog

まえの レッスンで つくった ゲームが、もう 入っているよ。

（もし 入って いなかったら、ヒントの 下に ある **「コードを書き換え」** を おすと、おてほんの コードに なるよ）

てきが とびまわる ように なったけど、ぶつかっても なにも おきないね。

こんどは **ライフ** を つかって、てきに ぶつかったら ライフが へる ように しよう。ライフが **0** に なったら ゲームオーバー だよ！

## きょうの ミッション @showdialog

🎯 **ミッション：てきに ぶつかって、ライフを へらして みよう**

（ミッションの ために、わざと ぶつかって いいよ！）

## タイマーを はずそう

これからは **じかん** では なく **ライフ** で おわる ゲームに するよ。

``||info:20 秒のカウントダウンを開始する||`` を つかんで、**ひだりの ブロック一覧（ツールボックス）の 上に ドロップ** して すてよう。

## ライフを 3 に しよう

``||info:情報||`` から ``||info:ライフを 3 にする||`` を ドラッグして、``||scene:背景色を [ ] に設定||`` の **すぐ下** に つなげよう。

がめんの みぎうえに **ハートが 3つ** 出るよ。

```blocks
scene.setBackgroundColor(7)
info.setLife(3)
```

## ぶつかった ときの イベント

ステージ1で、キャラが たべものに **さわった とき** に うごく ブロックを つかったね。こんどは **てきに さわった とき** だよ。

``||sprites:スプライト||`` から ``||sprites:Player タイプの スプライト が Enemy タイプのスプライト otherSprite と重なった時||`` を ドラッグして、**あいている ところ** に おこう。

~hint たべものの ブロックと どこが ちがうの？

**Food（たべもの）** の ところが **Enemy（てき）** に なっているよ。

もし Food に なっていたら、▼ を クリックして **Enemy** に かえよう。

hint~

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
})
```

## ライフを へらそう

``||info:情報||`` から ``||info:ライフを -1 だけ増やす||`` を ドラッグして、``||sprites:重なった時||`` の **中** に 入れよう。

~hint 「-1 だけ 増やす」って？

**マイナス 1 だけ 増やす** と いうのは、**1 へらす** と おなじ ことだよ。

hint~

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
})
```

## ぶつかった てきを けそう

このままだと、てきに ふれて いる あいだ ずっと ライフが へりつづけて、すぐに ゲームオーバーに なっちゃう。

ぶつかった てきは **きえる** ように しよう。``||sprites:スプライト||`` から ``||sprites:otherSprite を破壊する||`` を ドラッグして、ライフの ブロックの **下** に つなげよう。

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    otherSprite.destroy()
})
```

## がめんを ゆらそう

ぶつかった ことが よく わかる ように、がめんを **ぐらぐら** ゆらそう！

``||scene:シーン||`` から ``||scene:カメラを 4 ピクセルで 500 ミリ秒間揺らす||`` を ドラッグして、``||sprites:otherSprite を破壊する||`` の **下** に つなげよう。

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    otherSprite.destroy()
    scene.cameraShake(4, 500)
})
```

## ミッションに ちょうせん

ゲームを うごかして、てきに **わざと ぶつかって** みよう。

ハートが 1つ へって、がめんが ゆれたら **「ミッション クリア！」** だ！

## ライフが できた！ @showdialog

てきに ぶつかると ライフが へる ように なったね！ ライフが 0 に なると **GAME OVER** だよ。

でも…ぶつかった てきは きえるから、1かい ぶつかったら てきが いなく なっちゃう。

つぎの レッスンでは、**てきが どんどん 出てくる** ように しよう！

```blockconfig.global
info.setLife(3)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
})
info.changeLifeBy(-1)
let otherSprite: Sprite = null
otherSprite.destroy()
scene.cameraShake(4, 500)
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
info.startCountdown(20)
let てき = sprites.create(img`
    . . . . . c c c c c c . . . . .
    . . . c c c c c c c c c c . . .
    . . c c c c c c c c c c c c . .
    . c c c c c c c c c c c c c c .
    . c c 1 1 1 c c c c 1 1 1 c c .
    c c c 1 f f c c c c 1 f f c c c
    c c c 1 f f c c c c 1 f f c c c
    c c c c c c c c c c c c c c c c
    c c c c c c 2 2 2 2 c c c c c c
    c c c c c c c 2 2 c c c c c c c
    c c c c c c c c c c c c c c c c
    c c c c c c c c c c c c c c c c
    c c c c c c c c c c c c c c c c
    c c c . c c c . . c c c . c c c
    . c . . . c . . . . c . . . c .
    . . . . . . . . . . . . . . . .
    `, SpriteKind.Enemy)
てき.setPosition(20, 20)
てき.setVelocity(50, 50)
てき.setBounceOnWall(true)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
})
```

```customts

checker.start(22)
```
