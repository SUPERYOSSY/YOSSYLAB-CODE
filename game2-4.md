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
checker.start(24)
```
