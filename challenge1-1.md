# C1-1 ロケットとビーム

### @explicitHints true

## チャレンジ編へ ようこそ @showdialog

このコースでは、**シューティングゲーム** を作りながら、ゲームづくりで よく使う しくみを学びます。

**ヒントは すぐに見ないで、まず自分で考えてみよう。** 「どのブロックを、どこに入れればいいか」を予想してから、答え合わせにヒントを使うと力がつきます。

## 今回のミッション @showdialog

🎯 **ミッション：A ボタンで、ロケットからビームを発射しよう**

（パソコンでは **スペースキー** か **Z キー** が A ボタンです）

## ロケットを用意しよう

まずは、自分で動かすロケットを作ります。次の 5つのブロックを ``||loops(noclick):最初だけ||`` に入れよう。

1. ``||scene:背景色を [ ] に設定||`` … 宇宙らしく **黒** にする
2. ``||variables(sprites):変数 ロケット を Player タイプのスプライト にする||`` … 絵をかく
3. ``||controller:ロケット をボタンで動かす||``
4. ``||sprites:ロケット を画面内にとどめるかどうかを オン に設定する||``
5. ``||sprites:ロケット の位置を x y にする||`` … 画面の **下のほう** に置く

~hint 画面の大きさは？

MakeCode Arcade の画面は **横 160、たて 120** です。左上が x 0・y 0 です。

下のほうに置くなら、x は真ん中の **80**、y は **100** くらいがよいでしょう。

hint~

```blocks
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
```

## ボタンのイベント

「**A ボタンが押された時**」に何かをしたいときは、``||controller:コントローラー||`` の ``||controller:A ボタン が 押された 時||`` を使います。

このブロックを **あいているところ** に置こう。

~hint イベントとは？

「〜したとき」に動くブロックを **イベント** といいます。

``||loops(noclick):最初だけ||`` はゲームの最初に 1回だけ動きますが、イベントは **その出来事が起きるたびに** 何回でも動きます。

hint~

```blocks
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
})
```

## ビームを発射しよう

``||sprites:スプライト||`` の **発射体** のところにある ``||sprites:変数 ビーム を 発射体 を ロケット から 速度 vx 50 vy 50 にする||`` を、A ボタンのイベントの **中** に入れよう。

ビームの絵は、好きなようにかき直してもかまいません。

```blocks
let ビーム: Sprite = null
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    ビーム = sprites.createProjectileFromSprite(img`
        . 5 5 .
        5 5 5 5
        . 5 5 .
        . 4 4 .
        . 4 4 .
        . 2 2 .
        `, ロケット, 50, 50)
})
```

## ビームを真上に飛ばそう

ゲームを動かして A ボタンを押してみよう。ビームが **ななめ** に飛んでいきますね。

**真上** にまっすぐ飛ばすには、**vx** と **vy** をいくつにすればよいでしょう？ 考えてから数字を変えてみよう。

~hint 答え合わせ

- **vx**（横の速さ）は **0** … 横には動かない
- **vy**（たての速さ）は **マイナス** … 上に向かって動く。**-100** くらいがちょうどよい速さです

```blocks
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

hint~

## ミッションに挑戦

ゲームを動かして、A ボタン（スペースキー）でビームを発射しよう。

ビームが出たら **「ミッション クリア！」** です。

## 発射成功！ @showdialog

ボタンを押すとビームが飛ぶようになりました。

ビームは画面の外に出ると **自動で消える** ようになっています。これは **発射体（プロジェクタイル）** という特別なスプライトだからです。

次は、ビームでうちおとす **メテオ** を降らせよう！

```blockconfig.global
let ロケット = sprites.create(img`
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
controller.moveSprite(ロケット)
ロケット.setStayInScreen(true)
ロケット.setPosition(0, 0)
let ビーム = sprites.createProjectileFromSprite(img`
    . 5 5 .
    5 5 5 5
    . 5 5 .
    . 4 4 .
    . 4 4 .
    . 2 2 .
    `, ロケット, 50, 50)
```

```template
//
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
checker.start(101)
```
