# C1-2 メテオをうちおとせ

### @explicitHints true

## メテオが降ってくる！ @showdialog

前のレッスンで作ったゲームが、もう入っています。

（入っていなかったら、ヒントの下にある **「コードを書き換え」** を押すと、お手本のコードになります）

今回は、上から **メテオ** が次々と降ってくるようにします。ビームで当てたら得点、ロケットにぶつかったらライフが減る ── シューティングゲームの基本の形を完成させよう。

## 今回のミッション @showdialog

🎯 **ミッション：メテオをビームでうちおとして、スコアを 5 にしよう**

## ライフを用意しよう

``||info:情報||`` の ``||info:ライフを 3 にする||`` を、``||scene:背景色を [ ] に設定||`` の **すぐ下** に入れよう。

```blocks
scene.setBackgroundColor(15)
info.setLife(3)
```

## メテオを次々と出そう

**1秒ごと** に、**画面の上のはしのどこか** から、メテオが **下に向かって** 落ちてくるようにします。

使うブロックは次の 4つです。どう組み合わせればよいか、考えてから作ってみよう。

- ``||game:更新間隔 500 ミリ秒ごと||``
- ``||variables(sprites):変数 メテオ を Enemy タイプのスプライト にする||``（絵もかこう）
- ``||sprites:メテオ の位置を x y にする||``
- ``||sprites:メテオ の速度を vx 50 vy 50 にする||``

~hint 考え方のヒント

- 1秒は **1000 ミリ秒**
- 上のはしのどこか → x は ``||math:0 から 10 までのランダムな数字||`` で **10 から 150**、y は **0**
- 真下に落ちる → vx は **0**、vy は **プラス**（**40** くらい）

hint~

```blocks
let メテオ: Sprite = null
game.onUpdateInterval(1000, function () {
    メテオ = sprites.create(img`
        . . . . e e e e . . . .
        . . e e e e e e e e . .
        . e e d d e e e e e e .
        . e d d e e e e c e e .
        e e d e e e e e e e e e
        e e e e e c c e e e e e
        e e e e e c c e e d e e
        e e c e e e e e e e e e
        . e e e e e e e e e e .
        . e e e e e d e e e e .
        . . e e e e e e e e . .
        . . . . e e e e . . . .
        `, SpriteKind.Enemy)
    メテオ.setPosition(randint(10, 150), 0)
    メテオ.setVelocity(0, 40)
})
```

## 画面の外に出たメテオはどうなる？ @showdialog

ビームは画面の外に出ると自動で消えましたが、ふつうのスプライトは **画面の外に出ても消えません**。

見えないメテオがどんどんたまっていくと、ゲームがだんだん重くなってしまいます。

メテオにも「**画面の外に出たら自動で消える**」という設定をつけよう。

## 自動で消える設定

``||sprites:スプライト||`` の ``||sprites:メテオ の 自動的に破棄 を オン にする||`` を、メテオの速度のブロックの **下** に入れよう。

```blocks
let メテオ: Sprite = null
game.onUpdateInterval(1000, function () {
    メテオ = sprites.create(img`
        . . . . e e e e . . . .
        . . e e e e e e e e . .
        . e e d d e e e e e e .
        . e d d e e e e c e e .
        e e d e e e e e e e e e
        e e e e e c c e e e e e
        e e e e e c c e e d e e
        e e c e e e e e e e e e
        . e e e e e e e e e e .
        . e e e e e d e e e e .
        . . e e e e e e e e . .
        . . . . e e e e . . . .
        `, SpriteKind.Enemy)
    メテオ.setPosition(randint(10, 150), 0)
    メテオ.setVelocity(0, 40)
    メテオ.setFlag(SpriteFlag.AutoDestroy, true)
})
```

## ビームが当たったら

ビームがメテオに当たったら、**両方を消して、スコアを 1 増やす** ようにします。

``||sprites:重なった時||`` のブロックを使います。**どのタイプ** と **どのタイプ** が重なった時にすればよいでしょう？

~hint 答え合わせ

- ビームは **Projectile**（発射体）タイプ、メテオは **Enemy** タイプです
- ``sprite`` が **ビーム**、``otherSprite`` が **メテオ** になります。両方を ``||sprites:破壊する||`` で消そう

hint~

```blocks
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprite.destroy()
    otherSprite.destroy()
    info.changeScoreBy(1)
})
```

## ロケットにぶつかったら

メテオが **ロケット** にぶつかったら、**ライフを 1 減らして、メテオを消す** ようにしよう。

さっきと同じように、どのタイプとどのタイプが重なった時か考えて作ってみよう。がめんを揺らす ``||scene:カメラを揺らす||`` を入れると、ぶつかったことがよくわかります。

```blockconfig.local
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
})
```

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    otherSprite.destroy()
    scene.cameraShake(4, 500)
})
```

## ミッションに挑戦

メテオをよけながらビームで うちおとして、**スコア 5** を目指そう。

**「ミッション クリア！」** が出たら成功です。

## シューティングの完成！ @showdialog

「うつ・よける・得点・ライフ」がそろって、シューティングゲームの基本ができました。

でも、ずっと同じ速さだと、そのうち あきてしまいますね。次は **得点が上がるとレベルアップして、メテオが速くなる** ようにします。

```blockconfig.global
info.setLife(3)
game.onUpdateInterval(1000, function () {
})
let メテオ = sprites.create(img`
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
メテオ.setPosition(0, 0)
メテオ.setVelocity(50, 50)
メテオ.setFlag(SpriteFlag.AutoDestroy, true)
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
})
let sprite: Sprite = null
sprite.destroy()
let otherSprite: Sprite = null
otherSprite.destroy()
info.changeLifeBy(-1)
scene.cameraShake(4, 500)
```

```template
scene.setBackgroundColor(15)
let ロケット = sprites.create(img`
    . . . . . . . 9 9 . . . . . . .
    . . . . . . 9 9 9 9 . . . . . .
    . . . . . . 9 1 1 9 . . . . . .
    . . . . . 9 9 1 1 9 9 . . . . .
    . . . . . 9 9 9 9 9 9 . . . . .
    . . . . . 9 9 9 9 9 9 . . . . .
    . . . . 9 9 9 9 9 9 9 9 . . . .
    . . . 9 9 9 9 9 9 9 9 9 9 . . .
    . . 9 9 2 9 9 9 9 9 9 2 9 9 . .
    . 9 9 2 2 9 9 9 9 9 9 2 2 9 9 .
    9 9 2 2 2 9 9 9 9 9 9 2 2 2 9 9
    9 2 2 . . 9 9 9 9 9 9 . . 2 2 9
    . . . . . . 4 4 4 4 . . . . . .
    . . . . . . 4 5 5 4 . . . . . .
    . . . . . . . 5 5 . . . . . . .
    . . . . . . . . . . . . . . . .
    `, SpriteKind.Player)
controller.moveSprite(ロケット)
ロケット.setStayInScreen(true)
ロケット.setPosition(80, 100)
let ビーム: Sprite = null
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    ビーム = sprites.createProjectileFromSprite(img`
        . 5 5 .
        5 5 5 5
        . 5 5 .
        . 4 4 .
        . 4 4 .
        . 2 2 .
        `, ロケット, 0, -100)
})
```

```customts

checker.start(102)
```
