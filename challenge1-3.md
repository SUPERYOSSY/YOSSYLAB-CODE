# C1-3 レベルアップ

### @explicitHints true

## だんだん難しくしよう @showdialog

前のレッスンで作ったゲームが、もう入っています。

（入っていなかったら、ヒントの下にある **「コードを書き換え」** を押すと、お手本のコードになります）

今回は、**スコアが 10 上がるたびにレベルアップして、メテオが速くなる** ようにします。

そのために、プログラミングでとても大切な **変数** と **もし（条件分岐）** を使います。

## 今回のミッション @showdialog

🎯 **ミッション：スコア 10 でレベルアップして、メテオを速くしよう**

## 変数とは？ @showdialog

**変数** は、数などを **覚えておく箱** です。箱には名前をつけて、中身をあとから変えることができます。

ここでは「**レベル**」という名前の箱を作り、最初は **1** を入れておきます。レベルアップするたびに、箱の中身を 1 ずつ増やします。

じつは、これまで使ってきた ``ロケット`` や ``メテオ`` も、スプライトを入れておく変数です。

## レベルの変数を作ろう

``||variables:変数||`` の ``||variables:変数 レベル を 1 にする||`` を、``||info:ライフを 3 にする||`` の **すぐ下** に入れよう。

~hint 「レベル」が見つからないときは

``||variables:変数||`` の **「変数を作成する」** ボタンを押して、名前に **レベル** と入力しよう。

hint~

```blocks
scene.setBackgroundColor(15)
info.setLife(3)
let レベル = 1
```

## レベルでメテオの速さを変えよう

メテオの速さを、**レベル 1 なら 30、レベル 2 なら 60、レベル 3 なら 90…** にしたいと思います。

メテオの速度の **vy** を、どんな **式** にすればよいでしょう？ ``||math:計算||`` のブロックと ``||variables:レベル||`` を組み合わせて作ってみよう。

~hint 答え合わせ

30、60、90… は **レベル × 30** です。

``||math:計算||`` の ``||math:0 × 0||`` を vy にはめこみ、左に ``||variables:レベル||``、右に **30** を入れよう。

```blocks
let レベル = 0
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
    メテオ.setVelocity(0, レベル * 30)
    メテオ.setFlag(SpriteFlag.AutoDestroy, true)
})
```

hint~

## レベルアップの条件を考えよう @showdialog

レベルアップするのは、スコアが **10、20、30…** になったときです。

この数には共通点があります。そう、**10 で割り切れる**（10 で割った **あまりが 0**）数です。

これを **「もし スコアを 10 で割ったあまりが 0 なら、レベルを 1 増やす」** というプログラムにします。

## もし〜なら

``||logic:論理||`` の ``||logic:もし 真 なら||`` を、ビームがメテオに当たったときの ``||sprites:重なった時||`` の **中**（``||info:スコアを 1 だけ増やす||`` の **下**）に入れよう。

```blocks
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprite.destroy()
    otherSprite.destroy()
    info.changeScoreBy(1)
    if (true) {
    }
})
```

## 条件を作ろう

``||logic:もし 真 なら||`` の **真** のところに、「**スコアを 10 で割ったあまり = 0**」という条件を作ってはめこもう。

使うのは次の 3つです。

- ``||logic:論理||`` の ``||logic:0 = 0||``
- ``||math:計算||`` の ``||math:0 ÷ 1 のあまり||``
- ``||info:情報||`` の ``||info:スコア||``

~hint 答え合わせ

``||logic:0 = 0||`` の左に ``||math:0 ÷ 1 のあまり||`` を入れ、その中に ``||info:スコア||`` と **10** を入れます。右は **0** のままです。

hint~

```blocks
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprite.destroy()
    otherSprite.destroy()
    info.changeScoreBy(1)
    if (info.score() % 10 == 0) {
    }
})
```

## レベルアップ！

``||logic:もし||`` の **中** に、次の 2つを入れよう。

- ``||variables:変数 レベル を 1 だけ増やす||``
- ``||game:ゲーム||`` の ``||game:スプラッシュ画面||``（文字を **レベルアップ！** にする）

```blocks
let レベル = 0
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprite.destroy()
    otherSprite.destroy()
    info.changeScoreBy(1)
    if (info.score() % 10 == 0) {
        レベル += 1
        game.splash("レベルアップ！")
    }
})
```

## ミッションに挑戦

スコア 10 を目指そう。レベルアップの画面が出たら、A ボタンで続きをプレイします。

メテオが速くなったら **「ミッション クリア！」** です。

~hint レベルアップしないときは

- ``||variables:変数 レベル を 1 にする||`` は ``||loops(noclick):最初だけ||`` に入っていますか？ 0 のままだと、メテオが止まってしまいます
- ``||logic:もし||`` のブロックは、ビームの ``||sprites:重なった時||`` の **中** に入っていますか？
- 条件の右側は **0** になっていますか？

hint~

## 変数と条件分岐をマスター！ @showdialog

**変数** で「今のレベル」を覚えておき、**もし** で「レベルアップするタイミング」を決めました。

この 2つは、ほとんどすべてのゲームで使われています。次はいよいよ、**自分のアイデアでオリジナルのシューティング** を作ります！

```blockconfig.global
let レベル = 1
レベル += 1
game.splash("レベルアップ！")
```

```template
scene.setBackgroundColor(15)
info.setLife(3)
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
let メテオ: Sprite = null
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
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprite.destroy()
    otherSprite.destroy()
    info.changeScoreBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    otherSprite.destroy()
    scene.cameraShake(4, 500)
})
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

```customts

checker.start(103)
```
