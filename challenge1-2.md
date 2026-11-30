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

- ``||game:ゲームが更新された時 500 ミリ秒毎||``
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

``||sprites:スプライト||`` の ``||sprites:メテオ の 自動的に破壊 を オン||`` を、メテオの速度のブロックの **下** に入れよう。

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

ビームがメテオに当たったら、**メテオを消して、スコアを 1 増やす** ようにします。

``||sprites:重なった時||`` のブロックを使います。**どのタイプ** と **どのタイプ** が重なった時にすればよいでしょう？

~hint 答え合わせ

- ビームは **Projectile**（発射体）タイプ、メテオは **Enemy** タイプです
- 当たったメテオは ``otherSprite`` です。``||sprites:otherSprite を破壊する||`` で消そう

ビームは消さないので、1発で何個もメテオを うちぬけます。

hint~

```blocks
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeScoreBy(1)
})
```

## ロケットにぶつかったら

メテオが **ロケット** にぶつかったら、**ライフを 1 減らして、メテオを消す** ようにしよう。

さっきと同じように、どのタイプとどのタイプが重なった時か考えて作ってみよう。画面を揺らす ``||scene:カメラを 4 ピクセルで 500 ミリ秒間揺らす||`` を入れると、ぶつかったことがよくわかります。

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
checker.start(102)
```
