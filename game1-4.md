# 1-4 さわったら スコア

### @explicitHints true

## 「〜したとき」の ブロック @showdialog

まえの レッスンで つくった ゲームが、もう 入っているよ。

（もし 入って いなかったら、ヒントの 下に ある **「コードを書き換え」** を おすと、おてほんの コードに なるよ）

いままで つかった ブロックは、ぜんぶ ``||loops(noclick):最初だけ||`` の 中。ゲームが **はじまった ときに 1回だけ** うごく ブロックだったね。

こんどは、**「キャラが たべものに さわった とき」** に うごく ブロックを つかうよ。

このように「〜したとき」に うごく しくみを **イベント** と いうんだ。

## きょうの ミッション @showdialog

🎯 **ミッション：キャラで たべものを たべよう。たべたら たべものが きえて、スコアが 1 ふえる ように しよう**

## さわったとき ブロック

``||sprites:スプライト||`` から ``||sprites:Player タイプの sprite が Food タイプのスプライト otherSprite と重なった時||`` を ドラッグして、**あいている ところ** に おこう。

⚠️ ``||loops(noclick):最初だけ||`` の 中には 入れないよ。この ブロックは ひとりで おいておく ブロックなんだ。

~hint タイプを たしかめよう

ブロックの 中の タイプが、

- 1つめ … **Player**（キャラ）
- 2つめ … **Food**（たべもの）

に なっているか 見てね。ちがって いたら ▼ を クリックして えらびなおそう。

hint~

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
})
```

## スコアを ふやそう

``||info:情報||`` から ``||info:スコアを 1 だけ増やす||`` を ドラッグして、``||sprites:重なった時||`` ブロックの **中に** 入れよう。

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
})
```

## さわってみよう

キャラを うごかして、たべものに さわってみよう。

がめんの 右上に **スコア** が 出たね。…でも、さわっている あいだ ずっと **どんどん ふえて しまう！**

これは「さわっている あいだ ずっと」イベントが うごき つづけて いるから なんだ。

たべたら たべものが **きえる** ように すれば いいね。

## たべものを けそう

``||sprites:スプライト||`` から ``||sprites:otherSprite を破壊する||`` を ドラッグして、``||info:スコアを 1 だけ増やす||`` の **下に** つなげよう。

~hint 「otherSprite（アザースプライト）」って なに？

``||sprites:重なった時||`` ブロックの 中では、

- **sprite** … さわった ほう（キャラ）
- **otherSprite** … さわられた あいて（たべもの）

という いみ だよ。だから「otherSprite を 破壊する」は「さわった たべものを けす」と いう いみに なるんだ。

ブロックの 中が ``otherSprite`` に なっていない ときは、▼ を クリックして えらぼう。

hint~

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.destroy()
})
```

## ミッションに ちょうせん

もう一度 たべものに さわってみよう。

たべものが きえて、スコアが **1** に なったら… **「ミッション クリア！」** が 出るよ！

~hint 「ミッション クリア！」が 出ない ときは

- ``||sprites:重なった時||`` の タイプは **Player** と **Food** に なっている？
- ``||sprites:otherSprite を破壊する||`` の 中は ``otherSprite`` に なっている？ ``プレイヤー`` だと キャラが きえちゃうよ

hint~

## できたね！ @showdialog

「さわったら スコアが ふえる」── これで ゲームの しくみが できたね！

でも たべものが 1こ だけだと、すぐ おわって しまう…。

つぎの レッスンでは、たべものが **なんども あらわれる** ように して、**じかん せいげん** も つけるよ。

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
otherSprite.destroy()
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
checker.start(4)
```
