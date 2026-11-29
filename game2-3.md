# 2-3 てきを どんどん 出そう

### @explicitHints true

## てきを ふやしたい！ @showdialog

まえの レッスンで つくった ゲームが、もう 入っているよ。

（もし 入って いなかったら、ヒントの 下に ある **「コードを書き換え」** を おすと、おてほんの コードに なるよ）

いまは てきが **1ぴき だけ**。ぶつかると きえて、それで おしまい。

こんどは **2びょう ごとに あたらしい てきが 出てくる** ように しよう。じかんが たつほど てきが ふえて、どんどん むずかしく なるよ！

## きょうの ミッション @showdialog

🎯 **ミッション：てきが 3びき 出てくるまで、がんばって よけよう**

## なんども うごく ブロック

``||loops(noclick):最初だけ||`` の 中の ブロックは、ゲームの **さいしょに 1かい だけ** うごくよ。

**なんども** うごかしたい ときは、``||game:ゲーム||`` の ``||game:ゲームが更新された時 500 ミリ秒毎||`` を つかうよ。

``||game:ゲームが更新された時 500 ミリ秒毎||`` を ドラッグして、**あいている ところ** に おこう。数字を **2000** に しよう。

~hint ミリびょう って なに？

**1000 ミリびょう** が **1びょう** だよ。

だから 2000 ミリびょうは **2びょう**。2びょう ごとに 中の ブロックが うごくよ。

hint~

```blocks
game.onUpdateInterval(2000, function () {
})
```

## てきの ブロックを おひっこし

``||loops(noclick):最初だけ||`` の 中に ある ``||variables(sprites):変数 てき を Enemy タイプのスプライト にする||`` を つかんで、``||game:ゲームが更新された時 2000 ミリ秒毎||`` の **中** に うつそう。

いちばん 上の ブロックを つかむと、**下に つながった ブロックも いっしょに** うごくよ。位置・速度・はねかえりの ブロックも いっしょに うつしてね。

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
    てき.setPosition(20, 20)
    てき.setVelocity(50, 50)
    てき.setBounceOnWall(true)
})
```

## あそんでみよう

ゲームを うごかしてみよう。2びょう ごとに てきが ふえて いくね！

でも、てきが いつも **おなじ ばしょ（左上）** から 出てくる…。どこから 出るか わかって いたら、かんたんに よけられちゃうね。

## 出てくる ばしょを ランダムに

てきが **がめんの 上の はしの どこか** から 出てくる ように しよう。

おひっこし した ``||sprites:てき の位置を x 20 y 20 にする||`` の 数字を かえるよ。

- **x** … ``||math:計算||`` の ``||math:0 から 10 までのランダムな数字||`` を はめこんで、**10 から 150 まで** に しよう
- **y** … **10** に しよう（がめんの 上の はし）

~hint ステージ1を おもいだそう

ステージ1で、たべものを ランダムな ばしょに ワープ させたね。それと おなじ やりかた だよ。

hint~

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
    てき.setVelocity(50, 50)
    てき.setBounceOnWall(true)
})
```

## ミッションに ちょうせん

ゲームを うごかして、てきを よけながら たべものを あつめよう。

てきが **3びき** 出てくるまで がんばったら **「ミッション クリア！」** だ！

~hint てきが おおすぎて むずかしい ときは

``||game:ゲームが更新された時 2000 ミリ秒毎||`` の 数字を **大きく** してみよう。**4000** なら 4びょうに 1ぴき に なるよ。

hint~

## ゲームらしく なった！ @showdialog

じかんが たつほど てきが ふえて、どんどん むずかしく なる ── **ほんものの ゲームみたい** に なったね！

つぎの レッスンは、この ゲームを **きみの アイデアで かえる** ばんだよ。

```blockconfig.global
game.onUpdateInterval(2000, function () {
})
let てき = sprites.create(img`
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
    `, SpriteKind.Enemy)
てき.setPosition(0, 0)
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
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    otherSprite.destroy()
    scene.cameraShake(4, 500)
})
```

```customts

checker.start(23)
```
