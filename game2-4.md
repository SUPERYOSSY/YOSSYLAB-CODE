# 2-4 じぶんの よけゲームに しよう

### @explicitHints true

## ここからは きみの ばん！ @showdialog

まえの レッスンで つくった ゲームが、もう 入っているよ。

（もし 入って いなかったら、ヒントの 下に ある **「コードを書き換え」** を おすと、おてほんの コードに なるよ）

てきを よけながら たべものを あつめる ゲームが できたね。このレッスンでは、この ゲームを **きみの アイデアで かえて**、**きみだけの よけゲーム** に しよう！

このレッスンにも **こたえは ない** よ。

## きょうの ミッション @showdialog

🎯 **ミッション：ライフを のこした まま、スコア 10 を とろう**

## テーマを きめよう @showdialog

「**だれが、なにを よけて、なにを あつめる？**」を きめよう。たとえば…

- 🐟 **さかな** が **サメ** を よけて **エサ** を あつめる
- 🚀 **ロケット** が **いんせき** を よけて **ほし** を あつめる
- 🐭 **ねずみ** が **ねこ** を よけて **チーズ** を あつめる
- 🧙 **まほうつかい** が **おばけ** を よけて **ほうせき** を あつめる

キャラ・たべもの・てきの **絵** と、**はいけいの いろ** を テーマに あわせて かえよう。

## もっと たのしく しよう

ゲームを たのしく する アイデアを しょうかい するよ。**つかいたい ものだけ** つかってね。

~hint 🎲 てきの うごきを ランダムに する

てきが いつも おなじ むきに 出てくると、よけかたが わかって しまうね。

速度の **vx** と **vy** に ``||math:0 から 10 までのランダムな数字||`` を はめこもう。vx を **-60 から 60**、vy を **20 から 60** に すると、てきが いろいろな むきに とびだすよ。

```blocks
let てき: Sprite = null
game.onUpdateInterval(2000, function () {
    てき = sprites.create(img`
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
    てき.setPosition(randint(10, 150), 10)
    てき.setVelocity(randint(-60, 60), randint(20, 60))
    てき.setBounceOnWall(true)
})
```

hint~

~hint ❤️ たべものを たべたら ライフが ふえる

たべものの ``||sprites:重なった時||`` の 中に、``||info:ライフを 1 だけ増やす||`` を 入れよう。

これで、たべものを たべると ハートが 1つ ふえるよ。かんたんに なりすぎたら、てきを ふやそう。

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
    info.changeLifeBy(1)
})
```

hint~

~hint 🔊 ぶつかった ときに 音を ならす

てきの ``||sprites:重なった時||`` の 中に、``||music:音楽||`` の ``||music:play ピコーン！ バックグラウンドで||`` を 入れよう。

▼ を クリックして、ぶつかった ときに あう 音を さがしてみよう。

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    otherSprite.destroy()
    scene.cameraShake(4, 500)
    music.play(music.melodyPlayable(music.smallCrash), music.PlaybackMode.InBackground)
})
```

hint~

~hint 🏆 スコアで かちに する

``||info:情報||`` から ``||info:スコアが 10 になった時||`` を **あいている ところ** に おいて、中に ``||game:勝ち でゲームを終了する||`` を 入れよう。

スコアを **20** に すると、ライフが なくなる まえに 20 たべれば かち！

```blocks
info.onScore(20, function () {
    game.gameOver(true)
})
```

hint~

```blocks
info.onScore(20, function () {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
    info.changeLifeBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    otherSprite.destroy()
    scene.cameraShake(4, 500)
    music.play(music.melodyPlayable(music.smallCrash), music.PlaybackMode.InBackground)
})
```

## むずかしさを きめよう

じっさいに あそんでみて、**むずかし すぎず、かんたん すぎない** ように 数字を かえよう。

- ``||game:ゲームが更新された時 2000 ミリ秒毎||`` の **ミリびょう** … てきが 出てくる かんかく
- ``||sprites:てき の速度を vx 50 vy 50 にする||`` の **vx と vy** … てきの はやさ
- ``||info:ライフを 3 にする||`` の **数** … さいしょの ハートの 数

ライフを のこした まま スコア 10 を とったら **「ミッション クリア！」** だ！

## ステージ2 クリア！ @showdialog

🎉 **きみだけの よけゲームが かんせい したね！**

この ステージで おぼえた こと：

- **速度（vx と vy）** … かってに うごく スプライト
- **ライフ** … へったら ゲームオーバー
- **ゲームが更新された時（〜ミリ秒毎）** … なんども くりかえし うごく ブロック

ともだちに あそんで もらって、何点 とれるか きいてみよう！

```blockconfig.global
info.changeLifeBy(1)
info.onScore(10, function () {
})
game.gameOver(true)
```

```template
scene.setBackgroundColor(7)
info.setLife(3)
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
let てき: Sprite = null
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    otherSprite.destroy()
    scene.cameraShake(4, 500)
})
game.onUpdateInterval(2000, function () {
    てき = sprites.create(img`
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
    てき.setPosition(randint(10, 150), 10)
    てき.setVelocity(50, 50)
    てき.setBounceOnWall(true)
})
```

```customts

checker.start(24)
```
