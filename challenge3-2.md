# C3-2 ボスの反撃

### @explicitHints true

## ボスが攻撃してくる！ @showdialog

前のレッスンで作ったゲームが、もう入っています。

（入っていなかったら、ヒントの下にある **「コードを書き換え」** を押すと、お手本のコードになります）

今回は、ボスが **1.5秒ごとに弾をうって** 反撃してくるようにします。ロケットに当たったらライフが減ります。

そのために、**新しい種類（タイプ）** と **関数** という 2つの新しいしくみを使います。

## 今回のミッション @showdialog

🎯 **ミッション：ボスの弾に当たって、ライフが減るのをたしかめよう**

（わざと当たってみよう）

## ライフを用意しよう

``||info:情報||`` の ``||info:ライフを 3 にする||`` を、``||scene:背景色を [ ] に設定||`` の **すぐ下** に入れよう。

```blocks
scene.setBackgroundColor(15)
info.setLife(3)
```

## ボスの弾は何タイプ？ @showdialog

ボスの弾を、ロケットのビームと同じ **Projectile** タイプにすると、どうなるでしょう？

弾はボスの位置から出てくるので、出た瞬間にボスと重なります。すると「ビームがボスに当たった時」のブロックが動いて、**ボスが自分の弾でダメージを受けてしまいます**。

**Enemy** タイプにしても、ロケットのビームが弾に当たると「ボスに当たった」ことになってしまいます。

そこで、ボスの弾には **てきの弾** という **新しいタイプ** を作ります。

## 関数とは？ @showdialog

**関数** は、いくつかのブロックを **ひとまとめにして名前をつけたもの** です。

「ボスの攻撃」という関数を作っておけば、``||functions:呼び出し ボスの攻撃||`` の 1つのブロックで、いつでもボスに攻撃させることができます。

あとで攻撃のしかたを変えたくなったら、**関数の中だけ** を直せば、攻撃している すべての場所が変わります。

## 関数を作ろう

1. ツールボックスの ``||functions:関数||`` を開いて、**「関数を作成する...」** を押す
2. 名前を **ボスの攻撃** にして、**「完了」** を押す

``||functions:関数 ボスの攻撃||`` のブロックができます。

~hint 関数が見つからないときは

ツールボックスのいちばん下の **「高度なブロック」** を押すと、``||functions:関数||`` が出てきます。

hint~

```blocks
function ボスの攻撃 () {
}
```

## 弾をうつブロック

``||functions:関数 ボスの攻撃||`` の中に、次の 2つを入れよう。

1. ``||variables(sprites):変数 弾 を 発射体 を ボス から 速度 vx 50 vy 50 にする||`` … **真下** に飛ぶように vx と vy を決める
2. ``||sprites:弾 を Player タイプにする||`` … **Player** の ▼ を押して、いちばん下にある **「新しい 〜 を追加...」** を選び、名前を **てきの弾** にして新しい種類を作る

~hint 答え合わせ

- 真下に飛ぶ → vx **0**、vy **60** くらい
- ``||sprites:弾 を てきの弾 タイプにする||`` は、弾を作るブロックの **すぐ下** に入れます。弾が出た瞬間に種類を変えるので、ボスと重なってもダメージを受けません

hint~

```blockconfig.local
let ボス: Sprite = null
let 弾 = sprites.createProjectileFromSprite(img`
    . 2 2 .
    2 5 5 2
    2 5 5 2
    . 2 2 .
    `, ボス, 50, 50)
弾.setKind(SpriteKind.Player)
```

```blocks
namespace SpriteKind {
    export const てきの弾 = SpriteKind.create()
}
let ボス: Sprite = null
let 弾: Sprite = null
function ボスの攻撃 () {
    弾 = sprites.createProjectileFromSprite(img`
        . 2 2 .
        2 5 5 2
        2 5 5 2
        . 2 2 .
        `, ボス, 0, 60)
    弾.setKind(SpriteKind.てきの弾)
}
```

## 関数を呼び出そう

関数は、作っただけでは動きません。**呼び出す** と、中のブロックが動きます。

**1.5秒ごと** に ``||functions:呼び出し ボスの攻撃||`` が動くようにしよう。

~hint 答え合わせ

``||game:ゲームが更新された時 1500 ミリ秒毎||`` の中に、``||functions:関数||`` の ``||functions:呼び出し ボスの攻撃||`` を入れます。

hint~

```blockconfig.local
game.onUpdateInterval(1500, function () {
})
```

```blocks
game.onUpdateInterval(1500, function () {
    ボスの攻撃()
})
```

## 弾に当たったら

ボスの弾がロケットに当たったら、**弾を消して、ライフを 1 減らし、画面を揺らす** ようにしよう。

どのタイプとどのタイプが重なった時にすればよいでしょう？

~hint 答え合わせ

ロケットは **Player**、ボスの弾は **てきの弾** タイプです。当たった弾は ``otherSprite`` です。

hint~

```blockconfig.local
namespace SpriteKind {
    export const てきの弾 = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.てきの弾, function (sprite, otherSprite) {
})
info.changeLifeBy(-1)
scene.cameraShake(4, 500)
```

```blocks
namespace SpriteKind {
    export const てきの弾 = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.てきの弾, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeLifeBy(-1)
    scene.cameraShake(4, 500)
})
```

## ミッションに挑戦

ゲームを動かして、ボスの弾に **わざと当たって** みよう。ライフが減ったら **「ミッション クリア！」** です。

そのあとは、弾をよけながらボスをたおしてみよう。

~hint 弾が出ないときは

- ``||game:ゲームが更新された時 1500 ミリ秒毎||`` の中に ``||functions:呼び出し ボスの攻撃||`` が入っていますか？
- ボスの HP が勝手に減るときは、``||sprites:弾 を てきの弾 タイプにする||`` が弾を作るブロックの **すぐ下** にあるか確かめよう

hint~

## 反撃してくるボスになった！ @showdialog

**新しいタイプ** を作ると、「どれと どれが当たったか」を細かく分けられます。

**関数** にまとめた「ボスの攻撃」は、次のレッスンで中身を作りかえて、**たくさんの弾を一度にうつ** 攻撃にします。

```blockconfig.global
info.setLife(3)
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
let ボス = sprites.create(img`
    . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . 9 9 9 9 9 9 . . . . . . . . . . . . .
    . . . . . . . . . . . 9 9 9 9 9 9 9 9 9 9 . . . . . . . . . . .
    . . . . . . . . . . 9 9 9 9 9 9 9 9 9 9 9 9 . . . . . . . . . .
    . . . . . . . . . . 9 9 1 9 9 9 9 9 9 9 9 9 . . . . . . . . . .
    . . . . . . . . . 9 9 1 1 f 9 9 9 9 f 9 9 9 9 . . . . . . . . .
    . . . . . . . . . 9 9 1 9 f f 9 9 f f 9 9 9 9 . . . . . . . . .
    . . . . . . . . . 9 9 9 9 9 f 9 9 f 9 9 9 9 9 . . . . . . . . .
    . . . . . . b b b b b b b b b b b b b b b b b b b b . . . . . .
    . . . b b b b b b b b b b b b b b b b b b b b b b b b b b . . .
    . b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b .
    b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b
    b b b 5 2 b b b b 5 2 b b b b 5 2 b b b b 5 2 b b b b 5 2 b b b
    b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b
    . c c c c c c c c c c c c c c c c c c c c c c c c c c c c c c .
    . . . c c c c c c c c c c c c c c c c c c c c c c c c c c . . .
    . . . . . . c c c c 4 4 4 4 4 4 4 4 4 4 4 4 c c c c . . . . . .
    . . . . . . . . . . 4 4 4 4 4 4 4 4 4 4 4 4 . . . . . . . . . .
    . . . . . . . . . . . 5 5 5 5 5 5 5 5 5 5 . . . . . . . . . . .
    . . . . . . . . . . . . . . 5 5 5 5 . . . . . . . . . . . . . .
    `, SpriteKind.Enemy)
ボス.setPosition(80, 35)
ボス.setVelocity(40, 0)
ボス.setBounceOnWall(true)
let ボスHP = 10
ボス.sayText(ボスHP)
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
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Projectile, function (sprite, otherSprite) {
    otherSprite.destroy()
    ボスHP += -1
    ボス.sayText(ボスHP)
    if (ボスHP <= 0) {
        game.gameOver(true)
    }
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
checker.start(302)
```
