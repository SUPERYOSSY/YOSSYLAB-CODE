# C4-1 足場とジャンプ

### @explicitHints true

## チャレンジ4 横スクロールアクション @showdialog

チャレンジ4では、**横に長いステージを走ってジャンプで進む** アクションゲームを作ります。

ステージは **タイルマップ** でできています。タイルマップは、16×16 の小さな絵（**タイル**）をならべた大きな地図です。

- 🟫 **草の地面** と 🧱 **レンガ** … **壁**（乗れる・通りぬけられない）
- 🔴 **コイン**・🔥 **マグマ**・🚪 **扉** … 次のレッスンから使います

**ヒントは すぐに見ないで、まず自分で考えてみよう。**

## 今回のミッション @showdialog

🎯 **ミッション：ジャンプして、レンガの足場の上に乗ろう**

（パソコンでは **← →** で移動、**スペースキー** か **Z キー** が A ボタンです）

## 用意してあるもの @showdialog

``||loops(noclick):最初だけ||`` には、次のものが入っています。

- 空の色の背景
- ``||scene:タイルマップを [ ] に設定する||`` … ステージ1のタイルマップ
- 主人公の **ヒーロー** と、スタート地点（左から1列目・上から6行目のタイル）に置くブロック

ゲームを動かしてみよう。ヒーローは立っているだけで、まだ動きません。

## 左右に動かそう

``||controller:コントローラー||`` の ``||controller:ヒーロー をボタンで動かす 速度 vx 100 vy 0||`` を、``||loops(noclick):最初だけ||`` の **いちばん下** に入れよう。

~hint なぜ vy は 0 なの？

**vy** は たての速さです。0 にすると、↑ ↓ キーを押しても上下に動きません。

横スクロールアクションでは、上に行くのは **ジャンプ** だけにしたいからです。

hint~

```blocks
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`stage1`)
let ヒーロー = sprites.create(img`
    . . . . 7 7 7 7 . . . .
    . . . 7 7 7 7 7 7 . . .
    . . 7 7 6 6 6 6 7 7 . .
    . . 7 6 d d d d 6 7 . .
    . . 7 d f d d f d 7 . .
    . . 7 d d d d d d 7 . .
    . . . 7 d 3 3 d 7 . . .
    . . . 5 5 5 5 5 5 . . .
    . . 7 7 7 5 7 7 7 7 . .
    . d 7 7 7 7 7 7 7 7 d .
    . . . 7 7 7 7 7 7 . . .
    . . . 6 6 . . 6 6 . . .
    . . . 6 6 . . 6 6 . . .
    . . e e e . . e e e . .
    `, SpriteKind.Player)
tiles.placeOnTile(ヒーロー, tiles.getTileLocation(1, 6))
controller.moveSprite(ヒーロー, 100, 0)
```

## 重力をつけよう

ゲームを動かして ← → を押すと、ヒーローが **空中を歩いて** しまいます。

チャレンジ2で使った **重力** をつけよう。``||sprites:ヒーロー の ay（y方向の加速度） を 500 にする||`` を、``||loops(noclick):最初だけ||`` の いちばん下に入れよう。

ヒーローは落ちて、**地面のタイルの上に立ちます**。タイルマップの **壁** は、何もしなくてもスプライトを止めてくれます。

```blockconfig.local
let ヒーロー: Sprite = null
ヒーロー.ay = 500
```

```blocks
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`stage1`)
let ヒーロー = sprites.create(img`
    . . . . 7 7 7 7 . . . .
    . . . 7 7 7 7 7 7 . . .
    . . 7 7 6 6 6 6 7 7 . .
    . . 7 6 d d d d 6 7 . .
    . . 7 d f d d f d 7 . .
    . . 7 d d d d d d 7 . .
    . . . 7 d 3 3 d 7 . . .
    . . . 5 5 5 5 5 5 . . .
    . . 7 7 7 5 7 7 7 7 . .
    . d 7 7 7 7 7 7 7 7 d .
    . . . 7 7 7 7 7 7 . . .
    . . . 6 6 . . 6 6 . . .
    . . . 6 6 . . 6 6 . . .
    . . e e e . . e e e . .
    `, SpriteKind.Player)
tiles.placeOnTile(ヒーロー, tiles.getTileLocation(1, 6))
controller.moveSprite(ヒーロー, 100, 0)
ヒーロー.ay = 500
```

## カメラで追いかけよう

右へ進むと、ヒーローが画面の外に出てしまいます。ステージは画面よりずっと長いからです。

どのブロックを使えば、ヒーローがいつも画面に入るでしょう？ 考えてから入れてみよう。

~hint 答え合わせ

``||scene:シーン||`` の ``||scene:カメラでスプライト ヒーロー を追う||`` を入れると、カメラがヒーローについていきます。

hint~

```blocks
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`stage1`)
let ヒーロー = sprites.create(img`
    . . . . 7 7 7 7 . . . .
    . . . 7 7 7 7 7 7 . . .
    . . 7 7 6 6 6 6 7 7 . .
    . . 7 6 d d d d 6 7 . .
    . . 7 d f d d f d 7 . .
    . . 7 d d d d d d 7 . .
    . . . 7 d 3 3 d 7 . . .
    . . . 5 5 5 5 5 5 . . .
    . . 7 7 7 5 7 7 7 7 . .
    . d 7 7 7 7 7 7 7 7 d .
    . . . 7 7 7 7 7 7 . . .
    . . . 6 6 . . 6 6 . . .
    . . . 6 6 . . 6 6 . . .
    . . e e e . . e e e . .
    `, SpriteKind.Player)
tiles.placeOnTile(ヒーロー, tiles.getTileLocation(1, 6))
controller.moveSprite(ヒーロー, 100, 0)
ヒーロー.ay = 500
scene.cameraFollowSprite(ヒーロー)
```

## ジャンプしよう

``||controller:A ボタン が 押された 時||`` を置いて、その中に ``||sprites:ヒーロー の vy（y方向の速度） を -200 にする||`` を入れよう。

ゲームを動かして、A ボタンでジャンプできるか確かめよう。

```blockconfig.local
let ヒーロー: Sprite = null
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
})
ヒーロー.vy = -200
```

```blocks
let ヒーロー: Sprite = null
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    ヒーロー.vy = -200
})
```

## 空を飛べてしまう！

ジャンプの途中で **A ボタンを何回も押して** みよう。空中でもジャンプできて、どこまでも飛んでいけてしまいます。

**地面や足場に立っているときだけ** ジャンプできるようにするには、どうすればよいでしょう？

~hint ヒント

``||logic:論理||`` の ``||logic:もし 真 なら||`` を使います。

「立っている」は、「ヒーローの **下** が壁に当たっている」と言いかえられます。``||scene:シーン||`` の中から、それを調べるブロックを探してみよう。

hint~

~hint 答え合わせ

``||controller:A ボタン が 押された 時||`` の中を、次のようにします。

- ``||logic:もし 真 なら||`` の **真** のところに、``||scene:シーン||`` の ``||scene:mySprite が 左 の壁に当たった||`` を入れて、**ヒーロー** と **下** にかえる
- ``||sprites:ヒーロー の vy（y方向の速度） を -200 にする||`` を、``||logic:もし||`` の **中** に移す

hint~

```blockconfig.local
let ヒーロー: Sprite = null
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
})
ヒーロー.vy = -200
```

```blocks
let ヒーロー: Sprite = null
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (ヒーロー.isHittingTile(CollisionDirection.Bottom)) {
        ヒーロー.vy = -200
    }
})
```

## ミッションに挑戦

ゲームを動かして、スタートのすぐ右にある **レンガの足場** にジャンプで乗ろう。

足場の上に立ったら **「ミッション クリア！」** です。

~hint 足場に届かないときは

- A ボタンを押すのは、地面に立っているときだけです
- ジャンプが低いときは、vy を **-220** くらいにしてみよう（-250 より強くすると、高く飛びすぎて天井のない空へ飛び出します）

hint~

## 足場とジャンプ完成！ @showdialog

タイルマップの **壁** と **重力** を組み合わせるだけで、足場に乗れるアクションゲームの土台ができました。

``||logic:もし||`` で「立っているときだけ」にしたのが、ポイントです。

ステージには 🔴 **コイン** や 🔥 **マグマ** があります。次のレッスンでは、これに **さわったとき** の動きを作ります！

```blockconfig.global
let ヒーロー: Sprite = null
controller.moveSprite(ヒーロー, 100, 0)
ヒーロー.ay = 500
scene.cameraFollowSprite(ヒーロー)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
})
ヒーロー.vy = -200
if (ヒーロー.isHittingTile(CollisionDirection.Bottom)) {
}
```

```template
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`stage1`)
let ヒーロー = sprites.create(img`
    . . . . 7 7 7 7 . . . .
    . . . 7 7 7 7 7 7 . . .
    . . 7 7 6 6 6 6 7 7 . .
    . . 7 6 d d d d 6 7 . .
    . . 7 d f d d f d 7 . .
    . . 7 d d d d d d 7 . .
    . . . 7 d 3 3 d 7 . . .
    . . . 5 5 5 5 5 5 . . .
    . . 7 7 7 5 7 7 7 7 . .
    . d 7 7 7 7 7 7 7 7 d .
    . . . 7 7 7 7 7 7 . . .
    . . . 6 6 . . 6 6 . . .
    . . . 6 6 . . 6 6 . . .
    . . e e e . . e e e . .
    `, SpriteKind.Player)
tiles.placeOnTile(ヒーロー, tiles.getTileLocation(1, 6))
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
checker.start(401)
```

```assetjson
{
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"stage1\": {\n        \"id\": \"stage1\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAyODAwMDgwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDMwMDAzMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMjAyMDIwMjAwMDAwMDAwMDAwMDAzMDAwMzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAzMDAwMzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDIwMjAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAyMDIwMjAyMDAwMDAyMDAwMDAwMDIwMDAzMDAwMDAwMDMwMDAyMDAwMDAwMDAwMDAwMDMwMDAwMDAwNTAwMDEwMTAxMDEwMTAxMDEwMTAxMDEwMTAxMDEwMTAxMDEwMTA0MDQwMTAxMDEwMTAxMDEwMTAxMDEwNDA0MDQwMTAxMDEwMTAxMDEwMTAxMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjIyMjAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMjIyMDAwMDAwMDAwMDAwMDAwMDIyMjIwMjIwMDAyMDAwMDAwMDIwMDAwMDAwMDAwMDAwMjIyMjIyMjIyMjIyMjIyMjAyMjAyMjIyMjIyMjAwMjAyMjIyMjIyMg==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.castle.tilePath2\",\n            \"sprites.builtin.brick\",\n            \"sprites.dungeon.collectibleRedCrystal\",\n            \"sprites.dungeon.hazardLava0\",\n            \"sprites.dungeon.doorOpenNorth\"\n        ],\n        \"displayName\": \"stage1\"\n    },\n    \"stage2\": {\n        \"id\": \"stage2\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAzMDAwMDgwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDMwMDAzMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMzAwMDMwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDIwMjAyMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMjAyMDIwMDAwMDAwMDAwMDAwMDAwMDMwMDAzMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDMwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDMwMDAzMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDIwMjAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDIwMjAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAyMDIwMjAyMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDMwMDAwMDAwMDAwMDAwMDAwMDAwMDAzMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDUwMDAxMDEwMTAxMDEwMTAxMDQwNDA0MDEwMTAxMDEwMTA0MDQwNDA0MDEwMTAxMDEwMTAxMDEwNDA0MDQwMTAxMDEwMTAxMDEwMTAxMDEwNDA0MDQwNDAxMDEwMTAxMDEwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAyMjIyMDAwMDAwMDAwMDIwMjIwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIyMjIwMDAwMDAwMDAwMjAyMjAwMDAwMjAwMDAwMDIyMjIwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDIyMjIyMjAyMDAyMjIyMDIwMDIwMjIyMjIyMDAyMDIyMjIyMjIyMDAwMDIyMjIyMg==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.castle.tilePath2\",\n            \"sprites.builtin.brick\",\n            \"sprites.dungeon.collectibleRedCrystal\",\n            \"sprites.dungeon.hazardLava0\",\n            \"sprites.dungeon.doorOpenNorth\"\n        ],\n        \"displayName\": \"stage2\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"stage1\":\n            case \"stage1\":return tiles.createTilemap(hex`280008000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003000300000000000000000000000000000000000000000000000000000000000000000000000002020202020000000000000300030000000000000000000000000000000000000300030000000000000000000000000000000202020200000000000000000000000000000000020202020200000200000002000300000003000200000000000003000000050001010101010101010101010101010101010404010101010101010101040404010101010101010101`, img`\n            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .\n            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .\n            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .\n            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .\n            . . . . . . . . . . . . . . . . . . 2 2 2 2 2 . . . . . . . . . . . . . . . . .\n            . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2 2 2 2 . . . . . . . .\n            . . . . . . . . 2 2 2 2 2 . . 2 . . . 2 . . . . . . . 2 . . . . . . . . . . . .\n            2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 2 2 . . . 2 2 2 2 2 2 2 2 2\n`, [myTiles.transparency16,sprites.castle.tilePath2,sprites.builtin.brick,sprites.dungeon.collectibleRedCrystal,sprites.dungeon.hazardLava0,sprites.dungeon.doorOpenNorth], TileScale.Sixteen);\n            case \"stage2\":\n            case \"stage2\":return tiles.createTilemap(hex`30000800000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000300030000000000000000000000000003000300000000000000000000000000000000000000000000000000000000020202020200000000000000000000000202020200000000000000000300030000000000000000000000000300000000000000000000000000000300030000000000000000000000000000020202020000000000000000000000020202000000000200000000000000020202020000000000000200000000000000000000000000000000000000000000000000000000000000000000000000000000000300000000000000000000030000000200000000000000000500010101010101010404040101010101040404040101010101010104040401010101010101010104040404010101010101`, img`\n            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .\n            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .\n            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .\n            . . . . . . . . . 2 2 2 2 2 . . . . . . . . . . . 2 2 2 2 . . . . . . . . . . . . . . . . . . .\n            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2 2 2 2 . . . . . . . .\n            . . . 2 2 2 . . . . 2 . . . . . . . 2 2 2 2 . . . . . . 2 . . . . . . . . . . . . . . . . . . .\n            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2 . . . . . . . . . .\n            2 2 2 2 2 2 2 . . . 2 2 2 2 2 . . . . 2 2 2 2 2 2 2 . . . 2 2 2 2 2 2 2 2 2 . . . . 2 2 2 2 2 2\n`, [myTiles.transparency16,sprites.castle.tilePath2,sprites.builtin.brick,sprites.dungeon.collectibleRedCrystal,sprites.dungeon.hazardLava0,sprites.dungeon.doorOpenNorth], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
