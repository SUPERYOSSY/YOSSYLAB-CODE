# C1-4 オリジナルシューティング

### @explicitHints true

## 自分のゲームに仕上げよう @showdialog

前のレッスンで作ったゲームが、もう入っています。

（入っていなかったら、ヒントの下にある **「コードを書き換え」** を押すと、お手本のコードになります）

ここからは **自由制作** です。シューティングの基本の形をもとに、**自分のアイデア** を加えてオリジナルのゲームに仕上げよう。

このレッスンに **正解はありません**。

## 今回のミッション @showdialog

🎯 **ミッション：自分で作ったシューティングで、ライフを残したままスコア 15 をとろう**

## 設定を決めよう @showdialog

まずは「**だれが、何をうつゲーム？**」を決めて、絵と背景を変えよう。たとえば…

- 🐉 **ドラゴン** が **火の玉** で **おばけ** をたおす
- 🧙 **魔法使い** が **魔法** で **スライム** をたおす
- 🛸 **UFO** が **レーザー** で **いん石** をこわす
- 🐟 **潜水艦** が **ミサイル** で **サメ** を追いはらう

## アイデアを加えよう

ゲームをおもしろくするアイデアを紹介します。**使いたいものだけ** 取り入れよう。紹介していないブロックを自分で探して使うのも大歓迎です。

~hint 🌌 背景を星空にする

``||scene:シーン||`` の **エフェクト** にある ``||scene:星空 エフェクトを開始||`` を ``||loops(noclick):最初だけ||`` に入れると、背景に星が流れます。

```blocks
effects.starField.startScreenEffect()
```

hint~

~hint 💥 爆発しながら消える

ビームがメテオに当たったときの ``||sprites:otherSprite を破壊する||`` の **＋** を押すと、消えるときのエフェクトを選べます。**炎** にすると、爆発したように見えます。

```blocks
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprite.destroy()
    otherSprite.destroy(effects.fire, 200)
    info.changeScoreBy(1)
})
```

hint~

~hint 🔫 3方向にビームをうつ

A ボタンのイベントの中に、発射のブロックをあと 2つ入れよう。**vx** を **-50** と **50** にすると、ななめにも飛びます。

```blocks
let ビーム: Sprite = null
let ロケット: Sprite = null
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    ビーム = sprites.createProjectileFromSprite(img`
        . 5 5 .
        5 5 5 5
        . 5 5 .
        . 4 4 .
        . 4 4 .
        . 2 2 .
        `, ロケット, 0, -100)
    ビーム = sprites.createProjectileFromSprite(img`
        . 5 5 .
        5 5 5 5
        . 5 5 .
        . 4 4 .
        . 4 4 .
        . 2 2 .
        `, ロケット, -50, -100)
    ビーム = sprites.createProjectileFromSprite(img`
        . 5 5 .
        5 5 5 5
        . 5 5 .
        . 4 4 .
        . 4 4 .
        . 2 2 .
        `, ロケット, 50, -100)
})
```

hint~

~hint ❤️ 回復アイテムを降らせる

**7秒ごと** に、**Food** タイプのハートが降ってくるようにします。ロケットがとったらライフが 1 増えます。

メテオのときと同じ作り方です。``||sprites:重なった時||`` のタイプが **Player** と **Food** になっていることに注意しよう。

```blocks
let ハート: Sprite = null
game.onUpdateInterval(7000, function () {
    ハート = sprites.create(img`
        . 2 2 . . 2 2 .
        2 2 2 2 2 2 2 2
        2 2 2 2 2 2 2 2
        2 2 2 2 2 2 2 2
        . 2 2 2 2 2 2 .
        . . 2 2 2 2 . .
        . . . 2 2 . . .
        `, SpriteKind.Food)
    ハート.setPosition(randint(10, 150), 0)
    ハート.setVelocity(0, 30)
    ハート.setFlag(SpriteFlag.AutoDestroy, true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeLifeBy(1)
})
```

hint~

~hint 🏆 クリアの条件を作る

``||info:情報||`` の ``||info:スコアが 10 になった時||`` に ``||game:勝ち でゲームを終了する||`` を入れると、そのスコアでゲームクリアになります。

レベルアップと合わせて、**どのくらいのスコアでクリアにするとちょうどよいか** 考えてみよう。

```blocks
info.onScore(50, function () {
    game.gameOver(true)
})
```

hint~

```blocks
effects.starField.startScreenEffect()
info.onScore(50, function () {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeLifeBy(1)
})
```

## テストプレイと調整

ゲーム作りでいちばん大切なのは、**自分で何度も遊んで、ちょうどよい難しさに調整すること** です。

- メテオが出る間隔（ミリ秒）や速さ（レベル × いくつ？）
- ライフの数、回復アイテムの出る間隔
- レベルアップするスコア、クリアのスコア

ライフを残したままスコア 15 をとったら **「ミッション クリア！」** です。

## チャレンジ1 クリア！ @showdialog

🎉 **オリジナルのシューティングゲームの完成です！**

このコースで使ったしくみ：

- **ボタンのイベント** と **発射体**
- **タイプ** を使い分けた当たり判定
- **変数** と **もし（条件分岐）**

友だちに遊んでもらって、感想を聞いてみよう。「むずかしすぎる」「もっとこうしたい」という声が、次の改良のヒントになります。

```blockconfig.global
info.onScore(10, function () {
})
game.gameOver(true)
info.changeLifeBy(1)
```

```template
scene.setBackgroundColor(15)
info.setLife(3)
let レベル = 1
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
    if (info.score() % 10 == 0) {
        レベル += 1
        game.splash("レベルアップ！")
    }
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
    メテオ.setVelocity(0, レベル * 30)
    メテオ.setFlag(SpriteFlag.AutoDestroy, true)
})
```

```customts

checker.start(104)
```
