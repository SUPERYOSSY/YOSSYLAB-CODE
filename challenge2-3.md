# C2-3 地面と空の障害物

### @explicitHints true

## 2つの問題を直そう @showdialog

前のレッスンで作ったゲームが、もう入っています。

（入っていなかったら、ヒントの下にある **「コードを書き換え」** を押すと、お手本のコードになります）

今のゲームには、問題が 2つあります。

1. 空中でも A ボタンを押すと、何回でもジャンプできてしまう
2. 障害物が岩だけなので、ずっとジャンプしていれば よけられてしまう

今回は **もし（条件分岐）** を使って、この 2つを直します。

## 今回のミッション @showdialog

🎯 **ミッション：地面の岩と空のカラスをよけて、スコア 10 まで生き残ろう**

## 地面にいるかどうか @showdialog

「**地面にいる時だけ** ジャンプできる」ようにするには、まず「今、地面にいるか」を調べる必要があります。

スプライトには、**x・y** のほかに、**上・下・左・右** のはしの位置を調べる数があります。

ニンジャが地面に着地しているとき、ニンジャの **下** のはしは、画面のいちばん下の **120** になっています。

つまり、「**ニンジャの 下 が 120 以上** なら地面にいる」と考えられます。

## 地面にいる時だけジャンプ

A ボタンのイベントの中を、「**もし ニンジャの 下 が 120 以上 なら、ジャンプする**」に作りかえよう。

使うブロックは次の 3つです。

- ``||logic:論理||`` の ``||logic:もし 真 なら||``
- ``||logic:論理||`` の ``||logic:0 = 0||``（▼ で **≥** に変える）
- ``||sprites:スプライト||`` の ``||sprites:mySprite x||``（▼ で **ニンジャ** と **下** に変える）

~hint 答え合わせ

1. ``||logic:もし 真 なら||`` を A ボタンのイベントの中に入れ、``||sprites:ニンジャ の vy（y方向の速度） を -200 にする||`` を **もし の中** に移す
2. ``||logic:0 ≥ 0||`` を **真** のところにはめこむ
3. 左に ``||sprites:ニンジャ 下||``、右に **120** を入れる

hint~

```blockconfig.local
if (true) {
}
let ニンジャ: Sprite = null
```

```blocks
let ニンジャ: Sprite = null
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (ニンジャ.bottom >= 120) {
        ニンジャ.vy = -200
    }
})
```

## 空中ジャンプのテスト

ゲームを動かして、ジャンプ中に何回も A ボタンを押してみよう。もう空中ではジャンプできないはずです。

## 2種類の障害物 @showdialog

次は、空を飛ぶ **カラス** を出します。カラスは ニンジャの頭の **少し上** を飛んでくるので、**ジャンプするとぶつかります**。

岩が来たらジャンプ、カラスが来たらジャンプしない ── よく見て判断するゲームになります。

岩とカラスの どちらを出すかは、**ランダム** で決めます。「**もし 1〜2 のランダムな数が 1 なら 岩、そうでなければ カラス**」です。

## もし〜でなければ

``||logic:論理||`` の ``||logic:もし 真 なら でなければ||`` を使います。

1. このブロックを ``||game:ゲームが更新された時 1500 ミリ秒毎||`` の中に入れる
2. 岩を作る 4つのブロックを、**なら** のほうに移す
3. **真** のところに、「**1 から 2 までのランダムな数 = 1**」という条件をはめこむ

~hint 答え合わせ

``||logic:0 = 0||`` の左に ``||math:計算||`` の ``||math:0 から 10 までのランダムな数字||`` を入れ、**1 から 2** に変えます。右は **1** にします。

ランダムな数が 1 になるか 2 になるかは、半分ずつの確率です。

hint~

```blockconfig.local
if (true) {
} else {
}
```

```blocks
let 岩: Sprite = null
game.onUpdateInterval(1500, function () {
    if (randint(1, 2) == 1) {
        岩 = sprites.create(img`
            . . . . b b b b . . . .
            . . . b d d d b b . . .
            . . b d d b b b b b . .
            . b d d b b b b b c b .
            . b d b b b b b b b c .
            b d b b b b b c b b b c
            b b b b b b b b b b c c
            b b b c b b b b b b c c
            b b b b b b b b b c c c
            c b b b b b c b b c c c
            c c b b b b b b c c c c
            . c c c c c c c c c c .
            `, SpriteKind.Enemy)
        岩.setPosition(160, 114)
        岩.setVelocity(-80, 0)
        岩.setFlag(SpriteFlag.AutoDestroy, true)
    } else {
    }
})
```

## カラスを出そう

**でなければ** のほうに、カラスを作るブロックを入れよう。作り方は岩と同じです。

- タイプは **Enemy**（ぶつかったらゲームオーバー）
- 位置は x **160**、y **92**（ニンジャの頭の少し上）
- 速度は 岩と同じ **vx -80、vy 0**
- 画面の外に出たら自動で消す

~hint なぜ y は 92 なの？

地面に立っているニンジャは、y 104 から 120 のところにいます。カラスの絵は たて 8 ピクセルなので、y 92 に置くと 88 から 96 のところを飛びます。

地面にいれば頭の上を通りすぎますが、ジャンプすると ぶつかります。

hint~

```blockconfig.local
let カラス = sprites.create(img`
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    `, SpriteKind.Enemy)
カラス.setPosition(0, 0)
カラス.setVelocity(50, 50)
カラス.setFlag(SpriteFlag.AutoDestroy, true)
```

```blocks
let 岩: Sprite = null
let カラス: Sprite = null
game.onUpdateInterval(1500, function () {
    if (randint(1, 2) == 1) {
        岩 = sprites.create(img`
            . . . . b b b b . . . .
            . . . b d d d b b . . .
            . . b d d b b b b b . .
            . b d d b b b b b c b .
            . b d b b b b b b b c .
            b d b b b b b c b b b c
            b b b b b b b b b b c c
            b b b c b b b b b b c c
            b b b b b b b b b c c c
            c b b b b b c b b c c c
            c c b b b b b b c c c c
            . c c c c c c c c c c .
            `, SpriteKind.Enemy)
        岩.setPosition(160, 114)
        岩.setVelocity(-80, 0)
        岩.setFlag(SpriteFlag.AutoDestroy, true)
    } else {
        カラス = sprites.create(img`
            . . . . f f f . . . . .
            . . . f f f f f . . . .
            4 4 f 5 f f f f f f . .
            . 4 f f f f f f f f f .
            . . . f f f f f f f f f
            . . . . f f f f f f . .
            . . . . . . f f f . . .
            . . . . . . . . . . . .
            `, SpriteKind.Enemy)
        カラス.setPosition(160, 92)
        カラス.setVelocity(-80, 0)
        カラス.setFlag(SpriteFlag.AutoDestroy, true)
    }
})
```

## ミッションに挑戦

岩が来たらジャンプ、カラスが来たら そのまま。**スコア 10** まで生き残ったら **「ミッション クリア！」** です。

~hint カラスにぶつかってしまうときは

岩のすぐあとにカラスが来ると、ジャンプの着地が間に合わないことがあります。

- 障害物を出す間隔を **2000** ミリ秒にすると、余裕ができます
- ジャンプの vy を少し小さく（**-180** など）すると、早く着地します

hint~

## 条件分岐をマスター！ @showdialog

**もし** を使うと、「地面にいる時だけ」「ランダムで半分ずつ」のように、**場合によって動きを変える** ことができます。

次はいよいよ、自分のアイデアで **オリジナルのジャンプアクション** を作ります！

```blockconfig.global
let 岩 = sprites.create(img`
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
    . . . . . . . . . . . .
    . . . . . . . . . . . .
    `, SpriteKind.Enemy)
岩.setPosition(0, 0)
岩.setVelocity(50, 50)
岩.setFlag(SpriteFlag.AutoDestroy, true)
```

```template
namespace SpriteKind {
    export const Ground = SpriteKind.create()
}
scene.setBackgroundColor(9)
let 地面 = sprites.create(img`
    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7
    7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7 7 6 7 7
    e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d
    e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e
    e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e
    e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e e e e e e e e e d e e e e e e e e
    `, SpriteKind.Ground)
地面.setPosition(80, 117)
let ニンジャ = sprites.create(img`
    . . . . . f f f f f f . . . . .
    . . . . f f f f f f f f . . . .
    . . . f f f f f f f f f f . . .
    . 2 2 f 1 1 1 1 1 1 1 1 f . . .
    2 . 2 f 1 f f 1 1 f f 1 f . . .
    . . . f f f f f f f f f f . . .
    . . . . f f f f f f f f . . . .
    . . . 2 2 2 2 2 2 2 2 2 2 . . .
    . . f f f f f f f f f f f f . .
    . f f . f f f f f f f f . f f .
    . d . . f f f f f f f f . . d .
    . . . . f f f f f f f f . . . .
    . . . . f f f . . f f f . . . .
    . . . . f f . . . . f f . . . .
    . . . . f f . . . . f f . . . .
    . . . f f f . . . f f f . . . .
    `, SpriteKind.Player)
ニンジャ.setPosition(30, 60)
ニンジャ.ay = 500
ニンジャ.setStayInScreen(true)
let 岩: Sprite = null
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    ニンジャ.vy = -200
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.gameOver(false)
})
game.onUpdateInterval(1500, function () {
    岩 = sprites.create(img`
        . . . . b b b b . . . .
        . . . b d d d b b . . .
        . . b d d b b b b b . .
        . b d d b b b b b c b .
        . b d b b b b b b b c .
        b d b b b b b c b b b c
        b b b b b b b b b b c c
        b b b c b b b b b b c c
        b b b b b b b b b c c c
        c b b b b b c b b c c c
        c c b b b b b b c c c c
        . c c c c c c c c c c .
        `, SpriteKind.Enemy)
    岩.setPosition(160, 114)
    岩.setVelocity(-80, 0)
    岩.setFlag(SpriteFlag.AutoDestroy, true)
})
game.onUpdateInterval(1000, function () {
    info.changeScoreBy(1)
})
```

```customts
namespace checker {
    let cleared = false
    let mission = 0                  // いま 見はって いる ミッション番号
    const BannerKind = SpriteKind.create()
    // 見はって いる あいだに おぼえて おく こと
    let seenEnemies: number[] = []   // これまでに 出てきた てきの 番号
    let maxLife = 0                  // いちばん 多かった ときの ライフ
    let minEnemyVy = 9999            // てきの 下むきの 速さの いちばん 小さい 値
    // チャレンジ2（ジャンプアクション）
    let jumped = false               // プレイヤーが 上に とんだ ことが ある
    let landed = false               // とんだ あとに 地面（画面の 下）に もどった
    let seenAir = false              // 空中の てきが 出た
    let seenGround = false           // 地面の てきが 出た
    // チャレンジ3（ボスバトル）
    let bossHits = 0                 // ボスに 当たって 消えた ビームの 数
    let shotIds: number[] = []       // 前の フレームに あった ビーム
    let shotNear: boolean[] = []     // そのビームが ボスに ふれて いたか
    let bulletIds: number[] = []     // これまでに 出てきた てきの弾
    let maxSpread = 0                // 同時に 出ていた てきの弾の 向きの 種類
    // ステージ3（めいろ）
    let placedStart = false          // プレイヤーが スタート（列1・行1）に おかれた
    let hitWall = false              // プレイヤーが かべに ぶつかった
    let maxGems = 0                  // いちばん 多かった ときの ほうせきタイルの 数
    // チャレンジ4（横スクロールアクション）
    let firstMapWidth = -1           // さいしょの タイルマップの はば（ピクセル）
    let stageChanged = false         // タイルマップが つぎの ステージに かわった

    //% blockHidden=true
    export function start(no: number) {
        mission = no
        game.onUpdateInterval(250, function () {
            if (cleared) return
            observe()
            if (check(no)) {
                cleared = true
                // チャレンジ2・4 は 主人公が 下の ほうに いるので、上に 出す
                celebrate((no >= 200 && no < 300) || no >= 400)
            }
        })
        // ビームが ボスに 当たって 消えたかは、毎フレーム 見ないと わからない
        if (no >= 300 && no < 400) game.onUpdate(function () {
            if (!cleared) watchShots()
        })
        // かべに ぶつかった しゅんかんは みじかいので、毎フレーム 見る
        if (no >= 31 && no <= 35) game.onUpdate(function () {
            if (!cleared) watchMaze()
        })
    }

    // ステージ3: スタートに おかれたか、かべに ぶつかったか、ほうせきが いくつ あるか
    function watchMaze() {
        const p = firstOf(SpriteKind.Player)
        if (!p) return
        if (p.x == 24 && p.y == 24) placedStart = true
        if (p.isHittingTile(CollisionDirection.Left) || p.isHittingTile(CollisionDirection.Right)
            || p.isHittingTile(CollisionDirection.Top) || p.isHittingTile(CollisionDirection.Bottom)) hitWall = true
        maxGems = Math.max(maxGems, gemsLeft())
    }

    function gemsLeft(): number {
        return tiles.getTilesByType(sprites.dungeon.collectibleBlueCrystal).length
    }

    // 大きい（はば 24 いじょう）てき を ボスと みなす
    function boss(): Sprite {
        for (const e of sprites.allOfKind(SpriteKind.Enemy)) {
            if (e.width >= 24) return e
        }
        return null
    }

    // ビームが ボスに ふれた まま 消えたら「当たった」と 数える
    function watchShots() {
        const b = boss()
        const ids: number[] = []
        const near: boolean[] = []
        for (const s of sprites.allOfKind(SpriteKind.Projectile)) {
            ids.push(s.id)
            near.push(!!b && s.right >= b.left - 6 && s.left <= b.right + 6
                && s.bottom >= b.top - 6 && s.top <= b.bottom + 6)
        }
        for (let i = 0; i < shotIds.length; i++) {
            if (shotNear[i] && ids.indexOf(shotIds[i]) < 0) bossHits++
        }
        shotIds = ids
        shotNear = near
    }

    // 自分で 作った 種類（SpriteKind.create）の スプライトを「てきの弾」と みなす
    function bullets(): Sprite[] {
        const list: Sprite[] = []
        for (let k = 1000; k < 1020; k++) {
            if (k == BannerKind) continue
            for (const s of sprites.allOfKind(k)) list.push(s)
        }
        return list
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
        // チャレンジ2: ジャンプと 着地、空中・地面の てき
        const p = firstOf(SpriteKind.Player)
        if (p && p.ay > 0) {
            if (p.vy < -50) jumped = true
            else if (jumped && p.bottom >= scene.screenHeight() - 1) landed = true
        }
        for (const e of sprites.allOfKind(SpriteKind.Enemy)) {
            if (e.y < scene.screenHeight() - 20) seenAir = true
            else seenGround = true
        }
        // チャレンジ3: てきの弾
        const vxs: number[] = []
        for (const s of bullets()) {
            if (bulletIds.indexOf(s.id) < 0) bulletIds.push(s.id)
            if (vxs.indexOf(s.vx) < 0) vxs.push(s.vx)
        }
        maxSpread = Math.max(maxSpread, vxs.length)
        // チャレンジ4: タイルマップの はばが かわったら、つぎの ステージに 進んだ
        if (mission >= 400) {
            const tm = game.currentScene().tileMap
            if (tm) {
                const w = tm.areaWidth()
                if (firstMapWidth < 0) firstMapWidth = w
                else if (w != firstMapWidth) stageChanged = true
            }
        }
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
        // ---- ステージ3 めいろたんけんゲーム ----
        if (no == 31) {
            // スタートに おいた キャラを うごかして、かべに ぶつかった
            return placedStart && hitWall
        }
        if (no == 32) {
            // カメラが キャラを おいかけて うごいた（さいしょは まんなか 80, 60）
            return !!p && (scene.cameraProperty(CameraProperty.X) != 80
                || scene.cameraProperty(CameraProperty.Y) != 60)
        }
        if (no == 33) {
            // ほうせきを 3こ とって、スコア 3。とった ほうせきは ゆかに かわった
            return info.score() >= 3 && gemsLeft() <= maxGems - 3
        }
        if (no == 34 || no == 35) {
            // ゴールで「勝ち」に なると ゲームが おわって バナーが 出せないので、
            // ほうせきが あつまったら「勝ち」の がめんの もじを「MISSION CLEAR!」に かえておく
            // （ゲームオーバーの がめんの フォントは 日本語が 出ないので 英語）
            if (info.score() >= (no == 34 ? 3 : 5)) game.setGameOverMessage(true, "MISSION CLEAR!")
            return false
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
        // ---- チャレンジ2 ジャンプアクション（高学年）----
        if (no == 201) {
            // 重力（ay）を つけて、ジャンプして 着地した
            return landed
        }
        if (no == 202) {
            // 障害物が 3つ いじょう 出てきて、スコア 5（5びょう 生きのこった）
            return seenEnemies.length >= 3 && info.score() >= 5
        }
        if (no == 203) {
            // 地面と 空中の 2しゅるいの 障害物が 出てきて、スコア 10
            return seenAir && seenGround && info.score() >= 10
        }
        if (no == 204) {
            // じぶんの ジャンプアクションで スコア 20
            return seenEnemies.length >= 5 && info.score() >= 20
        }
        // ---- チャレンジ3 ボスバトル（高学年）----
        if (no == 301) {
            // ボスに ビームを 3かい 当てた
            return bossHits >= 3
        }
        if (no == 302) {
            // ボスの 弾（自分で 作った 種類）に 当たって ライフが へった
            return bulletIds.length >= 1 && info.hasLife() && info.life() < maxLife
        }
        if (no == 303) {
            // てきの弾が 3つ いじょうの 向きに 同時に 飛んだ（弾幕）
            return maxSpread >= 3
        }
        if (no == 304) {
            // じぶんの ボスバトルで、ライフを のこして ボスに 8かい 当てた
            return bossHits >= 8 && bulletIds.length >= 1 && lifeLeft()
        }
        // ---- チャレンジ4 横スクロールアクション（高学年）----
        if (no == 401) {
            // 重力で 地面に 立ち、ジャンプして 1だん 高い 足場（下の はしが 96 より 上）に 乗った
            return !!p && p.isHittingTile(CollisionDirection.Bottom) && p.bottom <= 96
        }
        if (no == 402) {
            // コインを 3まい とって、マグマで ライフが へった
            return info.score() >= 3 && info.hasLife() && info.life() < maxLife
        }
        if (no == 403) {
            // とびらで つぎの ステージに 進んだ
            return stageChanged
        }
        if (no == 404) {
            // じぶんの アクションで、ステージ2に 進んで、コインを あわせて 10まい
            return stageChanged && info.score() >= 10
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

    function celebrate(atTop: boolean) {
        const banner = sprites.create(label("ミッション クリア！", scene.screenWidth()), BannerKind)
        banner.setFlag(SpriteFlag.RelativeToCamera, true)
        banner.setFlag(SpriteFlag.Ghost, true)
        banner.z = 1000
        banner.left = 0
        if (atTop) banner.top = 0
        else banner.bottom = scene.screenHeight()
        effects.confetti.startScreenEffect(1500)
        music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.InBackground)
        // 5びょう たったら 小さな しるしに かえて、ずっと のこす（見のがしても わかるように）
        // ふだんは 左下、atTop の ときは 上の まんなか
        control.runInParallel(function () {
            pause(5000)
            const jp = image.getFontForText("クリア！")
            banner.setImage(label("クリア！", 4 * jp.charWidth + 8))
            if (atTop) {
                banner.x = scene.screenWidth() / 2
                banner.top = 0
            } else {
                banner.left = 0
                banner.bottom = scene.screenHeight()
            }
        })
    }
}
checker.start(203)
```
