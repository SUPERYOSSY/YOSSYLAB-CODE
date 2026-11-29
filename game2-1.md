# 2-1 てきを だそう

### @explicitHints true

## ステージ2 へ ようこそ！ @showdialog

ステージ1で つくった あつめゲームが、もう 入っているよ。

（もし 入って いなかったら、ヒントの 下に ある **「コードを書き換え」** を おすと、おてほんの コードに なるよ）

ステージ2では、この ゲームに **てき** を 出して、**てきを よけながら あつめる ゲーム** に していくよ！

## きょうの ミッション @showdialog

🎯 **ミッション：じぶんで かいた てきを、かべで はねかえりながら うごかそう**

## てきを 出そう

``||sprites:スプライト||`` から ``||variables(sprites):変数 てき を Enemy タイプのスプライト にする||`` を ドラッグして、``||loops(noclick):最初だけ||`` の **いちばん下** に つなげよう。

**Enemy（エネミー）** は えいごで「てき」と いう いみ だよ。

```blocks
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
```

## てきの 絵を かこう

てきの ブロックの **はいいろの 四角** を クリックして、てきの 絵を かこう。

おばけ、はち、かいじゅう… どんな てきに する？

~hint 絵を かくのが たいへんな ときは

絵を かく がめんの **「ギャラリー」** から えらんでも いいよ。

hint~

```blocks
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
```

## てきの ばしょを きめよう

てきも キャラも、さいしょは **がめんの まんなか** に 出てくるよ。これだと、キャラと てきが かさなって しまうね。

``||sprites:スプライト||`` から ``||sprites:てき の位置を x y にする||`` を ドラッグして、てきの ブロックの **すぐ下** に つなげよう。

x を **20**、y を **20** に して、てきを **左上** に おこう。

```blocks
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
```

## かってに うごく てき

キャラは やじるしキーで うごかしたね。てきは **じぶんで かってに うごいて** ほしい。

それには **速度（そくど）** を つかうよ。

``||sprites:スプライト||`` から ``||sprites:てき の速度を vx 50 vy 50 にする||`` を ドラッグして、位置の ブロックの **すぐ下** に つなげよう。

```blocks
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
```

## vx と vy って なに？ @showdialog

- **vx** … **よこ** に うごく はやさ。プラスなら **みぎ**、マイナスなら **ひだり** へ
- **vy** … **たて** に うごく はやさ。プラスなら **した**、マイナスなら **うえ** へ

数字が 大きいほど はやく うごくよ。ゲームを うごかして、てきが ななめに うごくのを 見てみよう！

## あれ？ どこかに 行っちゃった

てきが がめんの そとに 出て、いなく なっちゃったね。

てきが **かべで はねかえる** ように しよう。

``||sprites:スプライト||`` から ``||sprites:てき を壁で跳ね返すかどうかを オン に設定する||`` を ドラッグして、速度の ブロックの **すぐ下** に つなげよう。

```blocks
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
```

## ミッションに ちょうせん

ゲームを うごかして、てきが かべで はねかえりながら うごいたら **「ミッション クリア！」** だ！

~hint もっと はやく したい ときは

速度の **vx** と **vy** の 数字を 大きく してみよう。**80** や **100** に すると、ぐんと はやく なるよ。

マイナスの 数字にすると、うごきだす むきが かわるよ。

hint~

## てきが 出た！ @showdialog

てきが がめんの 中を とびまわる ように なったね！

でも、まだ キャラに ぶつかっても なにも おきない…。つぎの レッスンでは **ぶつかったら ライフが へる** ように するよ。

```blockconfig.global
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
てき.setPosition(20, 20)
てき.setVelocity(50, 50)
てき.setBounceOnWall(true)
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
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
})
```

```customts

checker.start(21)
```
