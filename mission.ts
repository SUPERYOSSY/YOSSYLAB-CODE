/**
 * ミッション チェッカー（チュートリアル用。ブロックには 出ません）
 *
 * 各レッスンの かくしコード（```customts）で mission.start(番号) を よびます。
 * 子どもが つくった ゲームを 見はって、ミッションが できたら
 * がめんの 下に「ミッション クリア！」を 出します。
 * 判定するのは「ブロックが 入っているか」「スコアが ふえたか」だけで、
 * 絵や アイデアの よしあしは 判定しません。
 */
namespace mission {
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

    function celebrate() {
        const text = "ミッション クリア！"
        const jp = image.getFontForText(text)
        const w = scene.screenWidth()
        const h = jp.charHeight + 6
        const img = image.create(w, h)
        // どんな はいけいの いろでも 目立つように、くろ地に きいろの 字
        img.fill(15)
        img.drawLine(0, 0, w - 1, 0, 5)
        img.print(text, Math.idiv(w - text.length * jp.charWidth, 2), 3, 5, jp)
        const banner = sprites.create(img, BannerKind)
        banner.setFlag(SpriteFlag.RelativeToCamera, true)
        banner.setFlag(SpriteFlag.Ghost, true)
        banner.z = 1000
        banner.left = 0
        banner.bottom = scene.screenHeight()
        banner.lifespan = 4000
        effects.confetti.startScreenEffect(1500)
        music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.InBackground)
    }
}
