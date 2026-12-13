# 3-5 じぶんの めいろゲームに しよう

### @explicitHints true

## ここからは きみの ばん！ @showdialog

まえの レッスンで つくった ゲームが、もう 入っているよ。

（もし 入って いなかったら、ヒントの 下に ある **「コードを書き換え」** を おすと、おてほんの コードに なるよ）

ほうせきを あつめて ゴールを めざす めいろゲームが できたね。このレッスンでは、この ゲームを **きみの アイデアで かえて**、**きみだけの めいろゲーム** に しよう！

このレッスンにも **こたえは ない** よ。

## きょうの ミッション @showdialog

🎯 **ミッション：きみの めいろで、ほうせきを 5こ いじょう あつめて ゴールしよう**

## めいろを かきかえよう

``||scene:タイルマップを [ ] に設定する||`` の **めいろの 絵** を クリックすると、**タイルマップの エディター** が ひらくよ。

1. ひだりの **My Tiles** から タイルを えらぶ
2. **えんぴつ** で めいろの 上を なぞる と、タイルが かわる
3. **かべ** に したい ところは、**「壁を描く」の ボタン** を おしてから なぞる
4. できたら みぎ下の **「完了」** を おす

~hint かべが どこか わからない ときは

エディターの みぎ上の **「壁を表示」** を オンに すると、かべの ばしょが **赤く** 見えるよ。

レンガの 絵を かいても、**かべを 描かないと とおりぬけ られる** ので 気を つけてね。

hint~

~hint 💎 ほうせきを ふやす

**My Tiles** から ほうせきの タイルを えらんで、めいろの 草の ところに かこう。

ミッションには ほうせきが **5こ いじょう** ひつようだよ。

hint~

## もっと たのしく しよう

ゲームを たのしく する アイデアを しょうかい するよ。**つかいたい ものだけ** つかってね。

~hint 👻 おいかけて くる てき

ステージ2で つくった **てき** を 出して、キャラを **おいかけて** こさせよう。

``||sprites:スプライト||`` の ``||sprites:てき が プレイヤー を追跡する スピード 30||`` を つかうと、てきが キャラの ほうへ うごくよ。かべには ぶつかるので、うまく にげよう！

ぶつかったら ライフが へる ように するのも ステージ2と おなじだよ。

```blocks
let てき = sprites.create(img`
    . . . . . . . . . . . .
    . . . c c c c c c . . .
    . . c c c c c c c c . .
    . c c 1 1 c c 1 1 c c .
    . c c 1 f c c 1 f c c .
    . c c c c c c c c c c .
    . c c c c c c c c c c .
    . c c c c c c c c c c .
    . c c c c c c c c c c .
    . c c . c c . c c . c .
    . c . . . c . . c . . .
    . . . . . . . . . . . .
    `, SpriteKind.Enemy)
tiles.placeOnTile(てき, tiles.getTileLocation(22, 1))
てき.follow(プレイヤー, 30)
info.setLife(3)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    tiles.placeOnTile(プレイヤー, tiles.getTileLocation(1, 1))
    scene.cameraShake(4, 500)
})
```

hint~

~hint 🪜 つぎの めいろへ すすむ

かいだんに ついたら、**つぎの めいろ** に かわる ように しよう。

かいだんの ``||scene:重なった時||`` の 中の ``||game:勝ち でゲームを終了する||`` を はずして、かわりに ``||scene:タイルマップを [ ] に設定する||`` と ``||scene:プレイヤー を タイルマップ内の 1 行 1 列目 の上に配置||`` を 入れよう。

タイルマップの 絵を クリックして、エディターの 上の **「マイアセット」** から **level3** を えらぶと、もう 1つの めいろに なるよ。level3 の ゴールは 📦 **たからばこ** だよ。

```blocks
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level3`)
    tiles.placeOnTile(プレイヤー, tiles.getTileLocation(1, 1))
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    game.gameOver(true)
})
```

hint~

~hint 🔊 ほうせきを とった ときに 音を ならす

ほうせきの ``||scene:重なった時||`` の 中に、``||music:音楽||`` の ``||music:play ピコーン！ バックグラウンドで||`` を 入れよう。

```blocks
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleBlueCrystal, function (sprite, location) {
    info.changeScoreBy(1)
    tiles.setTileAt(location, sprites.castle.tileGrass1)
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.InBackground)
})
```

hint~

## むずかしさを きめよう

じっさいに あそんでみて、**むずかし すぎず、かんたん すぎない** ように しよう。

- ``||info:60 秒のカウントダウンを開始する||`` の **びょうすう** … じかん せいげん
- ``||controller:プレイヤー をボタンで動かす||`` の **速度** … キャラの はやさ（⊕ で 出てくるよ）
- めいろの **大きさ** や **かべの かず** … エディターの ひだり下の 数字で 大きさを かえられるよ

ほうせきを **5こ いじょう** あつめて ゴールし、かちの がめんに **MISSION CLEAR!** と 出たら せいこう！

## ステージ3 クリア！ @showdialog

🎉 **きみだけの めいろゲームが かんせい したね！**

この ステージで おぼえた こと：

- **タイルマップ** … タイルを ならべて つくる 大きな 地図。かべも つくれる
- **カメラ** … キャラを おいかけて、大きな 地図を 見せる
- **タイルに 重なった時** … タイルに さわった ときに うごく ブロック

ともだちに きみの めいろで あそんで もらおう！

```blockconfig.global
let プレイヤー: Sprite = null
let てき: Sprite = null
てき.follow(プレイヤー, 30)
music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.InBackground)
```

```template
scene.setBackgroundColor(7)
tiles.setCurrentTilemap(tilemap`level2`)
let プレイヤー = sprites.create(img`
    . . . f f f f f f . . .
    . . f 5 5 5 5 5 5 f . .
    . f 5 5 5 5 5 5 5 5 f .
    f 5 5 f 5 5 5 5 f 5 5 f
    f 5 5 f 5 5 5 5 f 5 5 f
    f 5 5 5 5 5 5 5 5 5 5 f
    f 5 3 5 5 5 5 5 5 3 5 f
    f 5 5 5 4 4 4 4 5 5 5 f
    f 5 5 5 5 4 4 5 5 5 5 f
    . f 5 5 5 5 5 5 5 5 f .
    . . f 5 5 5 5 5 5 f . .
    . . . f f f f f f . . .
    `, SpriteKind.Player)
tiles.placeOnTile(プレイヤー, tiles.getTileLocation(1, 1))
controller.moveSprite(プレイヤー)
scene.cameraFollowSprite(プレイヤー)
info.startCountdown(60)
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleBlueCrystal, function (sprite, location) {
    info.changeScoreBy(1)
    tiles.setTileAt(location, sprites.castle.tileGrass1)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    game.gameOver(true)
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
checker.start(35)
```

```assetjson
{
  "tilemap.g.jres": "{\n    \"transparency16\": {\n        \"data\": \"hwQQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\",\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"tilemapTile\": true\n    },\n    \"level2\": {\n        \"id\": \"level2\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAxODAwMTEwMDAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDEwMTAxMDEwMTAxMDIwMTAxMDEwMTAxMDEwMTAyMDEwMTAxMDEwMTAxMDMwMjAyMDEwMjAyMDIwMjAxMDIwMTAyMDIwMjAyMDIwMTAyMDEwMjAyMDIwMjAxMDEwMjAyMDEwMjAzMDEwMTAxMDIwMTAyMDEwMTAxMDIwMTAxMDEwMjAxMDEwMjAxMDEwMjAyMDEwMjAxMDIwMjAyMDIwMTAyMDEwMjAxMDIwMjAyMDIwMjAxMDIwMjAyMDIwMjAyMDEwMjAxMDEwMTAxMDEwMTAyMDEwMjAxMDEwMTAxMDEwMjAxMDEwMTAxMDEwMjAyMDEwMjAyMDIwMjAyMDIwMTAyMDEwMjAyMDIwMjAyMDEwMjAyMDIwMjAyMDEwMjAyMDEwMTAxMDEwMTAxMDIwMTAyMDEwMjAxMDEwMTAyMDEwMTAxMDEwMTAyMDEwMjAyMDIwMjAyMDIwMjAxMDIwMTAyMDEwMjAxMDIwMTAyMDIwMjAyMDIwMTAyMDEwMjAyMDMwMTAxMDEwMTAxMDIwMTAxMDEwMjAxMDIwMTAxMDEwMTAxMDIwMTAxMDEwMjAyMDEwMjAyMDIwMjAyMDIwMjAyMDIwMjAxMDIwMjAyMDIwMjAxMDIwMjAyMDEwMjAyMDEwMjAxMDEwMTAxMDEwMTAxMDEwMjAxMDEwMTAxMDEwMjAxMDEwMTAyMDEwMjAyMDEwMjAxMDIwMjAyMDIwMjAyMDEwMjAyMDIwMjAyMDEwMjAyMDIwMTAyMDEwMjAyMDEwMTAxMDIwMzAxMDEwMTAyMDEwMTAxMDEwMTAyMDEwMTAxMDIwMTAxMDMwMjAyMDEwMjAyMDIwMTAyMDIwMTAyMDIwMjAyMDIwMTAyMDIwMjAxMDIwMjAxMDEwMjAyMDMwMTAxMDEwMTAyMDEwMTAxMDEwMTAxMDEwMTAxMDEwMTAyMDEwMTAxMDQwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjAyMDAwMDIwMDAwMDAwMjAwMDAwMDAyMDAyMjIyMjIwMjAyMjIyMjAyMDIyMDIyMDAyMDIwMDIwMjAwMDIwMDAyMDAwMDIyMDAyMDIyMjIyMjAyMDIwMjIyMjIwMjIyMjAyMDIwMDAwMjAyMDAwMDAyMDAwMDAyMDAyMjIyMjIyMjAyMDIyMjIyMDIyMjIyMDAyMDAwMDIwMjAyMDAwMjAwMDAwMjAyMDIyMjIyMjIwMjAyMDIwMjAyMjIyMjAyMDAyMDAwMDIwMDAyMDIwMDAwMDIwMDAyMDAyMjIyMjIyMjIyMjIwMjIyMjIwMjIyMDAyMDIwMDAwMDAyMDAwMDAyMDAwMjAyMDAyMDIyMjIyMjIyMDIyMjIyMDIyMjAyMDAyMDAwMjAwMjAwMDAwMjAwMDIwMDAyMDAyMjIwMjIyMjAyMjIyMjAyMjIwMDIyMDAyMDAwMDAyMDAwMDAwMDAwMDAyMDAyMDIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMg==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.castle.tileGrass1\",\n            \"sprites.builtin.brick\",\n            \"sprites.dungeon.collectibleBlueCrystal\",\n            \"sprites.dungeon.stairLarge\",\n            \"sprites.dungeon.chestClosed\"\n        ],\n        \"displayName\": \"level2\"\n    },\n    \"level3\": {\n        \"id\": \"level3\",\n        \"mimeType\": \"application/mkcd-tilemap\",\n        \"data\": \"MTAxMDAwMGIwMDAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMTAxMDEwMTAyMDEwMTAxMDEwMTAyMDEwMTAzMDIwMjAxMDIwMTAyMDIwMTAyMDIwMjAxMDIwMTAyMDEwMjAyMDEwMjAxMDEwMTAxMDIwMzAyMDEwMTAxMDIwMTAyMDIwMTAyMDIwMjAyMDIwMjAxMDIwMjAyMDIwMjAxMDIwMjAxMDEwMTAxMDEwMTAyMDEwMTAxMDEwMTAyMDEwMjAyMDEwMjAyMDIwMjAxMDIwMjAyMDIwMjAxMDIwMTAyMDIwMzAyMDEwMTAyMDEwMTAxMDEwMTAyMDEwMTAxMDIwMjAxMDIwMTAyMDIwMTAyMDIwMjAxMDIwMjAyMDEwMjAyMDEwMTAxMDIwMTAxMDEwMTAyMDEwMTAxMDEwNTAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIyMjIyMjIyMjIyMjIyMjIyMDIwMDIwMDAwMDIwMDAyMDAyMDIyMjIwMjIyMDIwMjAwMjAyMDAyMDIwMDAyMDIwMDIyMjIyMjIyMDIyMjIyMDAyMDAwMDIwMDAwMDIwMjAwMjIyMjIyMDIyMjIyMDIwMDIwMjIwMDAwMDIwMDAyMDAyMDIyMjIwMjIyMDIyMjAwMjAwMDIwMDIwMDAwMDIwMjIyMjIyMjIyMjIyMjIyMg==\",\n        \"tileset\": [\n            \"myTiles.transparency16\",\n            \"sprites.castle.tileGrass1\",\n            \"sprites.builtin.brick\",\n            \"sprites.dungeon.collectibleBlueCrystal\",\n            \"sprites.dungeon.stairLarge\",\n            \"sprites.dungeon.chestClosed\"\n        ],\n        \"displayName\": \"level3\"\n    },\n    \"*\": {\n        \"mimeType\": \"image/x-mkcd-f4\",\n        \"dataEncoding\": \"base64\",\n        \"namespace\": \"myTiles\"\n    }\n}",
  "tilemap.g.ts": "// Auto-generated code. Do not edit.\nnamespace myTiles {\n    //% fixedInstance jres blockIdentity=images._tile\n    export const transparency16 = image.ofBuffer(hex``);\n\n    helpers._registerFactory(\"tilemap\", function(name: string) {\n        switch(helpers.stringTrim(name)) {\n            case \"level2\":\n            case \"level2\":return tiles.createTilemap(hex`18001100020202020202020202020202020202020202020202020202020101010101010201010101010101020101010101010302020102020202010201020202020201020102020202010102020102030101010201020101010201010102010102010102020102010202020201020102010202020202010202020202020102010101010101020102010101010102010101010102020102020202020201020102020202020102020202020102020101010101010201020102010101020101010101020102020202020202010201020102010201020202020201020102020301010101010201010102010201010101010201010102020102020202020202020202010202020202010202020102020102010101010101010102010101010102010101020102020102010202020202020102020202020102020201020102020101010203010101020101010101020101010201010302020102020201020201020202020201020202010202010102020301010101020101010101010101010101020101010402020202020202020202020202020202020202020202020202`, img`\n            2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2\n            2 . . . . . . 2 . . . . . . . 2 . . . . . . . 2\n            2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 2 . . 2\n            2 . 2 . . . . 2 . 2 . . . 2 . . . 2 . . 2 . . 2\n            2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2 2 2 2 2\n            2 . 2 . . . . . . 2 . 2 . . . . . 2 . . . . . 2\n            2 . 2 2 2 2 2 2 . 2 . 2 2 2 2 2 . 2 2 2 2 2 . 2\n            2 . . . . . . 2 . 2 . 2 . . . 2 . . . . . 2 . 2\n            2 2 2 2 2 2 . 2 . 2 . 2 . 2 . 2 2 2 2 2 . 2 . 2\n            2 . . . . . . 2 . . . 2 . 2 . . . . . 2 . . . 2\n            2 . 2 2 2 2 2 2 2 2 2 2 . 2 2 2 2 2 . 2 2 2 . 2\n            2 . 2 . . . . . . . . 2 . . . . . 2 . . . 2 . 2\n            2 . 2 . 2 2 2 2 2 2 . 2 2 2 2 2 . 2 2 2 . 2 . 2\n            2 . . . 2 . . . . 2 . . . . . 2 . . . 2 . . . 2\n            2 . 2 2 2 . 2 2 . 2 2 2 2 2 . 2 2 2 . 2 2 . . 2\n            2 . . . . . 2 . . . . . . . . . . . 2 . . . . 2\n            2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2\n`, [myTiles.transparency16,sprites.castle.tileGrass1,sprites.builtin.brick,sprites.dungeon.collectibleBlueCrystal,sprites.dungeon.stairLarge,sprites.dungeon.chestClosed], TileScale.Sixteen);\n            case \"level3\":\n            case \"level3\":return tiles.createTilemap(hex`10000b000202020202020202020202020202020202010101010201010101010201010302020102010202010202020102010201020201020101010102030201010102010202010202020202020102020202020102020101010101010201010101010201020201020202020102020202020102010202030201010201010101010201010102020102010202010202020102020201020201010102010101010201010101050202020202020202020202020202020202`, img`\n            2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2\n            2 . . . . 2 . . . . . 2 . . . 2\n            2 . 2 . 2 2 . 2 2 2 . 2 . 2 . 2\n            2 . 2 . . . . 2 . 2 . . . 2 . 2\n            2 . 2 2 2 2 2 2 . 2 2 2 2 2 . 2\n            2 . . . . . . 2 . . . . . 2 . 2\n            2 . 2 2 2 2 . 2 2 2 2 2 . 2 . 2\n            2 . 2 . . 2 . . . . . 2 . . . 2\n            2 . 2 . 2 2 . 2 2 2 . 2 2 2 . 2\n            2 . . . 2 . . . . 2 . . . . . 2\n            2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2\n`, [myTiles.transparency16,sprites.castle.tileGrass1,sprites.builtin.brick,sprites.dungeon.collectibleBlueCrystal,sprites.dungeon.stairLarge,sprites.dungeon.chestClosed], TileScale.Sixteen);\n        }\n        return null;\n    })\n\n}\n// Auto-generated code. Do not edit.\n"
}
```
