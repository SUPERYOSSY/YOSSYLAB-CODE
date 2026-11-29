# 1-6 じぶんの ゲームに しよう

### @explicitHints true

## ここからは きみの ばん！ @showdialog

まえの レッスンで かんせいした ゲームが、もう 入っているよ。

（もし 入って いなかったら、ヒントの 下に ある **「コードを書き換え」** を おすと、おてほんの コードに なるよ）

ここまでは おてほんの とおりに つくって きたね。このレッスンでは、この ゲームを **きみの アイデアで かえて**、**きみだけの ゲーム** に しよう！

このレッスンには **こたえが ない** よ。すきな ように つくってね。

## きょうの ミッション @showdialog

🎯 **ミッション：じぶんの アイデアで かえた ゲームを あそんで、スコア 5 を とろう**

## テーマを きめよう @showdialog

まずは「**だれが なにを あつめる ゲーム？**」を きめよう。たとえば…

- 🐱 **ねこ** が **さかな** を あつめる
- 🚀 **ロケット** が **ほし** を あつめる
- 🐝 **はち** が **はな** を あつめる
- 👻 **おばけ** が **キャンディ** を あつめる

もちろん、じぶんで かんがえた テーマでも OK！

## 絵と いろを かえよう

きめた テーマに あわせて、つぎの 3つを かえよう。

1. **キャラの 絵** … ``||variables(sprites):変数 プレイヤー を Player タイプのスプライト にする||`` の 絵を クリック
2. **たべものの 絵** … ``||variables(sprites):変数 たべもの を Food タイプのスプライト にする||`` の 絵を クリック
3. **はいけいの いろ** … ``||scene:背景色を [ ] に設定||`` の いろを クリック

~hint 絵を 1から かきなおすのが たいへんな ときは

絵を かく がめんの **「ギャラリー」** から えらんでも いいよ。ねこや ロケットも あるよ。

hint~

```blocks
scene.setBackgroundColor(9)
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
```

## もっと たのしく しよう

ゲームを もっと たのしく する ブロックを 3つ しょうかい するよ。**つかいたい ものだけ** つかってね。

どれも ``||sprites:重なった時||`` ブロックの 中に 入れると、たべた ときに うごくよ。

~hint 🔔 たべた ときに 音を ならす

``||music:音楽||`` から ``||music:play ピコーン！ バックグラウンドで||`` を 入れよう。

▼ を クリックすると、ほかの 音にも かえられるよ。

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.InBackground)
})
```

hint~

~hint ✨ たべた ときに キラキラ させる

``||sprites:スプライト||`` から ``||sprites:sprite にエフェクト 紙吹雪 をかける||`` を 入れよう。

``sprite`` は たべた キャラの ことだよ。たべた しゅんかんに キャラが キラキラ するよ。▼ で エフェクトの しゅるいも かえられるよ。

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
    sprite.startEffect(effects.confetti, 500)
})
```

hint~

~hint 🏆 スコアで かちに する

``||info:情報||`` から ``||info:スコアが 10 になった時||`` を **あいている ところ** に おこう。

その 中に、``||game:ゲーム||`` から ``||game:勝ち でゲームを終了する||`` を 入れよう。

スコアが 10 に なると「YOU WIN!」に なるよ。じかん ないに 10 たべられるかな？

```blocks
info.onScore(10, function () {
    game.gameOver(true)
})
```

hint~

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.InBackground)
    sprite.startEffect(effects.confetti, 500)
})
info.onScore(10, function () {
    game.gameOver(true)
})
```

## むずかしさを きめよう

じっさいに あそんでみて、**むずかし すぎず、かんたん すぎない** ように 数字を かえよう。

- ``||info:秒のカウントダウンを開始する||`` の **びょうすう**
- ``||controller:ボタンで動かす||`` の **速度**
- ``||info:スコアが 10 になった時||`` の **スコア**

あそんで スコア 5 を とったら **「ミッション クリア！」** だ！

## かんせい！ おめでとう！ @showdialog

🎉 **きみだけの ゲームが かんせい したね！**

この ステージで おぼえた こと：

- **スプライト** … キャラや ものを 出す
- **x と y** … がめんの ばしょ
- **イベント** … 「〜したとき」に うごく
- **ランダム** … サイコロ みたいに きまる 数

ともだちや おうちの 人に、きみの ゲームを あそんで もらおう！

```blockconfig.global
let プレイヤー = sprites.create(img`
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
    `, SpriteKind.Player)
controller.moveSprite(プレイヤー)
プレイヤー.setStayInScreen(true)
let たべもの = sprites.create(img`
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
    `, SpriteKind.Food)
let otherSprite: Sprite = null
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
})
otherSprite.setPosition(0, 0)
let sprite: Sprite = null
sprite.startEffect(effects.confetti, 500)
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
namespace checker {
    let cleared = false
    const BannerKind = SpriteKind.create()

    //% blockHidden=true
    export function start(no: number) {
        game.onUpdateInterval(250, function () {
            if (cleared) return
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
checker.start(6)
```
