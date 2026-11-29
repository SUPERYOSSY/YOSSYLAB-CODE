# 1-1 キャラを つくろう

### @explicitHints true

## ゲームを つくろう！ @showdialog

これから 6つの レッスンで、じぶんだけの **「あつめゲーム」** を つくるよ。

キャラを うごかして、たべものを あつめて、スコアを かせぐ ゲームだ！

さいしょは、ゲームの 主人公（しゅじんこう）＝ **キャラ** を つくろう。

## きょうの ミッション @showdialog

🎯 **ミッション：はいけいの いろを かえて、じぶんで かいた キャラを 出そう**

できたら、ゲームの がめんの 下に **「ミッション クリア！」** と 出るよ。

## はいけいの いろ

まずは ゲームの **はいけい（うしろの いろ）** を きめよう。

``||scene:シーン||`` から ``||scene:背景色を [ ] に設定||`` を ドラッグして、``||loops(noclick):最初だけ||`` の 中に 入れよう。

``||loops(noclick):最初だけ||`` の 中の ブロックは、ゲームが はじまった ときに 1回だけ うごくよ。

```blocks
scene.setBackgroundColor(9)
```

## すきな いろに しよう

ブロックの 中の **いろの まる** を クリックすると、いろを えらべるよ。

すきな いろを えらんで、ひだりの ゲーム がめんの いろが かわるのを 見てね。

~hint くろ（まっくろ）は えらばないでね

まっくろ だと、ミッションの チェックで「いろを かえていない」と おもわれて しまうよ。

hint~

```blocks
scene.setBackgroundColor(7)
```

## スプライトって なに？ @showdialog

ゲームに 出てくる キャラや ものの ことを **スプライト** と よぶよ。

これから つくる 主人公も、あとで 出てくる たべものも、ぜんぶ スプライトだ。

## キャラを 出そう

``||sprites:スプライト||`` から ``||variables(sprites):変数 プレイヤー を Player タイプのスプライト にする||`` を ドラッグして、``||scene:背景色を [ ] に設定||`` の **下に** つなげよう。

まだ 絵が ないので、がめんには なにも 出ないよ。つぎで 絵を かこう。

```blocks
scene.setBackgroundColor(7)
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
```

## キャラの 絵を かこう

ブロックの 中の **はいいろの しかく** を クリックすると、絵を かく がめんが ひらくよ。

すきな いろで、きみだけの キャラを かいてみよう。かけたら 右下の **「完了」** を おしてね。

~hint 絵を かくのが むずかしい ときは

絵を かく がめんの 上に ある **「ギャラリー」** を おすと、できあがった 絵の 中から えらべるよ。

hint~

~hint かきかたの コツ

- まずは 大きく りんかく（まわりの せん）を かく
- つぎに 中を ぬる
- さいごに 目を かく

ちいさくても、目が あるだけで キャラっぽく なるよ。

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
```

## ミッション クリアを たしかめよう

ゲームの がめんを 見てみよう。

- はいけいの いろが かわった？
- きみの キャラが まんなかに いる？

がめんの 下に **「ミッション クリア！」** が 出たら せいこう！

~hint 「ミッション クリア！」が 出ない ときは

- はいけいが **くろ** に なっていない？ ほかの いろに してみよう
- キャラの 絵は かけている？ はいいろの しかくを クリックして たしかめよう
- ブロックは ``||loops(noclick):最初だけ||`` の 中に 入っている？

hint~

## できたね！ @showdialog

きみの キャラが ゲームに とうじょうしたね！

いまは まだ うごかないけど、つぎの レッスンで **やじるしキーで うごかせる** ように するよ。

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
```

```template
//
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
checker.start(1)
```
