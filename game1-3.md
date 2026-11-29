# 1-3 たべものを おこう

### @explicitHints true

## あつめる ものを 出そう @showdialog

まえの レッスンで つくった キャラが、もう 入っているよ。

（もし 入って いなかったら、ヒントの 下に ある **「コードを書き換え」** を おすと、おてほんの コードに なるよ）

こんどは キャラが あつめる **たべもの** を がめんに おこう。

## きょうの ミッション @showdialog

🎯 **ミッション：じぶんで かいた たべものを、がめんの すきな ばしょに おこう（まんなか いがい）**

## たべものの スプライト

たべものも **スプライト** だよ。

``||sprites:スプライト||`` から ``||variables(sprites):変数 たべもの を Food タイプのスプライト にする||`` を ドラッグして、``||loops(noclick):最初だけ||`` の いちばん下に つなげよう。

~hint 「Food（フード）」って なに？

スプライトには **タイプ（しゅるい）** が あるよ。

- キャラは **Player（プレイヤー）**
- たべものは **Food（フード）**

タイプを わけておくと、あとで「キャラが たべものに さわったら」という プログラムが かけるんだ。

hint~

```blocks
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
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    `, SpriteKind.Food)
```

```blockconfig.local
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
```

## たべものの 絵を かこう

**はいいろの しかく** を クリックして、たべものの 絵を かこう。

りんご、ケーキ、おにぎり… なんでも いいよ！

~hint 絵を かくのが むずかしい ときは

絵を かく がめんの 上の **「ギャラリー」** から えらんでも いいよ。

hint~

```blocks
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
```

## キャラと かさなっている！ @showdialog

ゲームの がめんを 見てみよう。たべものが キャラと **おなじ ばしょ（まんなか）** に 出てきて、かさなって しまったね。

スプライトは、さいしょは がめんの **まんなか** に 出てくるんだ。

つぎは、たべものを べつの ばしょに うごかそう。

## ばしょの きめかた @showdialog

がめんの ばしょは、2つの 数字で きめるよ。

- **x（エックス）** … よこの ばしょ。**左はしが 0、右はしが 160**
- **y（ワイ）** … たての ばしょ。**上はしが 0、下はしが 120**

y は **下に 行くほど 大きく** なるのが ポイント！ まんなかは x が 80、y が 60 だよ。

## ばしょを きめよう

``||sprites:スプライト||`` から ``||sprites:たべもの の位置を x 0 y 0 にする||`` を ドラッグして、``||loops(noclick):最初だけ||`` の いちばん下に つなげよう。

x を **130**、y を **30** に してみよう。たべものは どこに 行くかな？

```blocks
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
```

## いろいろ ためそう

数字を かえて、たべものを いろいろな ばしょに おいてみよう。

- x を **10** に すると？
- y を **110** に すると？
- 左下の すみっこに おくには、x と y を いくつに すれば いいかな？

さいごは、すきな ばしょに おいて **「ミッション クリア！」** を 出そう。

~hint 「ミッション クリア！」が 出ない ときは

- たべものの 絵は かけている？
- x が 80 で y が 60 だと まんなかの ままだよ。どちらかを かえてみよう

hint~

## できたね！ @showdialog

キャラと たべものが そろったね！

でも いまは、キャラが たべものに さわっても なにも おこらない…。

つぎの レッスンでは、**さわったら スコアが ふえる** ように するよ。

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
たべもの.setPosition(0, 0)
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
checker.start(3)
```
