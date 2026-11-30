# yossylab-code

* name: ゲームづくりラボコード
* description: MakeCode Arcade の ブロックで、じぶんだけの ゲームを つくろう！ しくみを おぼえたら、さいごは きみの アイデアで かえる ばん。
* allowcodecarryover: true
* bannerurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage1.png
* backgroundurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/bg-game.png
* primarycolor: #5C406C
* secondarycolor: #FFF609
* tertiarycolor: #87F2FF
* highlightcolor: #FF8135
* completednodecolor: #78DC52

## stage1

* name: ステージ1 あつめゲーム → ステージ2 よけゲーム
* layout: manual
* description: 1-1〜1-6 は キャラを うごかして たべものを あつめる ゲーム（スプライト・ばしょ・イベント・ランダム）。2-1〜2-4 は その ゲームに てきを たして、よけながら あつめる ゲームに するよ（速度・ライフ・くりかえし）。

### game1-1

* name: 1-1 キャラを つくろう
* description: はいけいの いろを かえて、じぶんで かいた キャラを 出そう
* type: tutorial
* url: https://github.com/SUPERYOSSY/YOSSYLAB-CODE/game1-1
* imageurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage1.png
* position: 0 0
* tags: スプライト
* allowcodecarryover: false
* next: game1-2

### game1-2

* name: 1-2 キャラを うごかそう
* description: やじるしキーで キャラを うごかそう
* type: tutorial
* url: https://github.com/SUPERYOSSY/YOSSYLAB-CODE/game1-2
* imageurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage1.png
* position: 1 0
* tags: コントローラー
* next: game1-3

### game1-3

* name: 1-3 たべものを おこう
* description: x と y で、たべものを すきな ばしょに おこう
* type: tutorial
* url: https://github.com/SUPERYOSSY/YOSSYLAB-CODE/game1-3
* imageurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage1.png
* position: 2 0
* tags: ばしょ（x と y）
* next: game1-4

### game1-4

* name: 1-4 さわったら スコア
* description: 「〜したとき」に うごく イベントで、スコアを ふやそう
* type: tutorial
* url: https://github.com/SUPERYOSSY/YOSSYLAB-CODE/game1-4
* imageurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage1.png
* position: 3 0
* tags: イベント
* next: game1-5

### game1-5

* name: 1-5 ランダムと タイマー
* description: たべものを ランダムな ばしょに 出して、じかん せいげんを つけよう
* type: tutorial
* url: https://github.com/SUPERYOSSY/YOSSYLAB-CODE/game1-5
* imageurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage1.png
* position: 4 0
* tags: ランダム
* next: game1-6

### game1-6

* name: 1-6 じぶんの ゲームに しよう
* description: こたえは ない！ きみの アイデアで ゲームを かえよう
* type: tutorial
* url: https://github.com/SUPERYOSSY/YOSSYLAB-CODE/game1-6
* imageurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage1.png
* position: 5 0
* tags: つくる
* next: game2-1
* edges: 5 1, 0 1

### game2-1

* name: 2-1 てきを だそう
* description: かってに うごいて、かべで はねかえる てきを 出そう
* type: tutorial
* url: https://github.com/SUPERYOSSY/YOSSYLAB-CODE/game2-1
* imageurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage2.png
* position: 0 2
* tags: 速度
* next: game2-2

### game2-2

* name: 2-2 ぶつかったら ライフが へる
* description: てきに ぶつかったら ライフが へる ように しよう
* type: tutorial
* url: https://github.com/SUPERYOSSY/YOSSYLAB-CODE/game2-2
* imageurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage2.png
* position: 1 2
* tags: ライフ
* next: game2-3

### game2-3

* name: 2-3 てきを どんどん 出そう
* description: 2びょう ごとに あたらしい てきが 出てくる ように しよう
* type: tutorial
* url: https://github.com/SUPERYOSSY/YOSSYLAB-CODE/game2-3
* imageurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage2.png
* position: 2 2
* tags: くりかえし
* next: game2-4

### game2-4

* name: 2-4 じぶんの よけゲームに しよう
* description: こたえは ない！ きみの アイデアで よけゲームを かえよう
* type: tutorial
* url: https://github.com/SUPERYOSSY/YOSSYLAB-CODE/game2-4
* imageurl: https://raw.githubusercontent.com/SUPERYOSSY/YOSSYLAB-CODE/main/images/card-stage2.png
* position: 3 2
* tags: つくる
