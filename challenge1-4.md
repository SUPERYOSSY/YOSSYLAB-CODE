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

``||scene:シーン||`` の ``||scene:画面エフェクト 紙吹雪 を開始||`` を ``||loops(noclick):最初だけ||`` に入れて、▼ で **星空** を選ぶと、背景に星が流れます。

```blocks
effects.starField.startScreenEffect()
```

hint~

~hint 💥 爆発しながら消える

ビームがメテオに当たったときの ``||sprites:otherSprite を破壊する||`` の **＋** を押すと、消えるときのエフェクトを選べます。**火** にすると、爆発したように見えます。

```blocks
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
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
namespace checker {
    let cleared = false
    const BannerKind = SpriteKind.create()
    // 見はって いる あいだに おぼえて おく こと
    let seenEnemies: number[] = []   // これまでに 出てきた てきの 番号
    let maxLife = 0                  // いちばん 多かった ときの ライフ
    let minEnemyVy = 9999            // てきの 下むきの 速さの いちばん 小さい 値

    //% blockHidden=true
    export function start(no: number) {
        game.onUpdateInterval(250, function () {
            if (cleared) return
            observe()
            if (check(no)) {
                cleared = true
                celebrate()
            }
        })
    }

    function firstOf(kind: number): Sprite {
        const list = sprites.allOfKind(kind)
        return list.length > 0 ? list[0] : null
    }

    // とうめい いがいの 点が 1つでも あれば「絵が かいてある」
    function isDrawn(img: Image): boolean {
        for (let x = 0; x < img.width; x++)
            for (let y = 0; y < img.height; y++)
                if (img.getPixel(x, y) != 0) return true
        return false
    }

    function observe() {
        for (const e of sprites.allOfKind(SpriteKind.Enemy)) {
            if (seenEnemies.indexOf(e.id) < 0) seenEnemies.push(e.id)
            if (e.vy > 0 && e.vy < minEnemyVy) minEnemyVy = e.vy
        }
        // info.life() は ライフを 使って いないと 3 を 入れて しまうので、hasLife() で たしかめてから 読む
        if (info.hasLife()) maxLife = Math.max(maxLife, info.life())
    }

    function lifeLeft(): boolean {
        return !info.hasLife() || info.life() > 0
    }

    function atEdge(s: Sprite): boolean {
        return s.left <= 0 || s.top <= 0
            || s.right >= scene.screenWidth() || s.bottom >= scene.screenHeight()
    }

    function check(no: number): boolean {
        const p = firstOf(SpriteKind.Player)
        const f = firstOf(SpriteKind.Food)
        if (no == 1) {
            // はいけいの いろを かえて、絵を かいた キャラを 出す
            return !!p && isDrawn(p.image) && scene.backgroundColor() != 0
        }
        if (no == 2) {
            // キャラを うごかして、はみ出さずに がめんの はしまで 行く
            return !!p && (p.flags & SpriteFlag.StayInScreen) != 0 && atEdge(p)
        }
        if (no == 3) {
            // 絵を かいた たべものを、まんなか いがいの ばしょに おく
            return !!f && isDrawn(f.image) && (f.x != 80 || f.y != 60)
        }
        if (no == 4) {
            // たべものを たべて きえた、スコアが 1 いじょう
            return info.score() >= 1 && !f
        }
        if (no == 5) {
            // たべものが きえずに、スコア 5 いじょう
            return info.score() >= 5 && !!f
        }
        if (no == 6) {
            // じぶんの ゲームで スコア 5 いじょう
            return info.score() >= 5
        }
        // ---- ステージ2 よけゲーム ----
        if (no == 21) {
            // 絵を かいた てきが、かべで はねかえりながら うごいている
            for (const e of sprites.allOfKind(SpriteKind.Enemy)) {
                if (isDrawn(e.image) && (e.vx != 0 || e.vy != 0)
                    && (e.flags & SpriteFlag.BounceOnWall) != 0) return true
            }
            return false
        }
        if (no == 22) {
            // ライフを つかっていて、てきに ぶつかって ライフが へった
            return info.hasLife() && info.life() < maxLife
        }
        if (no == 23) {
            // てきが 3びき いじょう 出てきた
            return seenEnemies.length >= 3
        }
        if (no == 24) {
            // てきが 出る ゲームで、ライフが のこった まま スコア 10
            return info.score() >= 10 && seenEnemies.length >= 3 && lifeLeft()
        }
        // ---- チャレンジ1 シューティング（高学年）----
        if (no == 101) {
            // ボタンで ビームを 発射した
            return sprites.allOfKind(SpriteKind.Projectile).length > 0
        }
        if (no == 102) {
            // メテオが 3つ いじょう 出てきて、ビームで 5こ こわした
            return seenEnemies.length >= 3 && info.score() >= 5
        }
        if (no == 103) {
            // スコア 10 いじょうで、さいしょより 速い メテオが 出てきた（レベルアップ）
            if (info.score() < 10) return false
            for (const e of sprites.allOfKind(SpriteKind.Enemy)) {
                if (e.vy > minEnemyVy) return true
            }
            return false
        }
        if (no == 104) {
            // じぶんの シューティングで、ライフが のこった まま スコア 15
            return info.score() >= 15 && seenEnemies.length >= 3 && lifeLeft()
        }
        return false
    }

    // どんな はいけいの いろでも 目立つように、くろ地に きいろの 字
    function label(text: string, w: number): Image {
        const jp = image.getFontForText(text)
        const img = image.create(w, jp.charHeight + 6)
        img.fill(15)
        img.drawRect(0, 0, w, img.height, 5)
        img.print(text, Math.idiv(w - text.length * jp.charWidth, 2), 3, 5, jp)
        return img
    }

    function celebrate() {
        const banner = sprites.create(label("ミッション クリア！", scene.screenWidth()), BannerKind)
        banner.setFlag(SpriteFlag.RelativeToCamera, true)
        banner.setFlag(SpriteFlag.Ghost, true)
        banner.z = 1000
        banner.left = 0
        banner.bottom = scene.screenHeight()
        effects.confetti.startScreenEffect(1500)
        music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.InBackground)
        // 5びょう たったら 左下の 小さな しるしに かえて、ずっと のこす（見のがしても わかるように）
        control.runInParallel(function () {
            pause(5000)
            const jp = image.getFontForText("クリア！")
            banner.setImage(label("クリア！", 4 * jp.charWidth + 8))
            banner.left = 0
            banner.bottom = scene.screenHeight()
        })
    }
}
checker.start(104)
```
