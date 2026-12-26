---
sidebar_position: 6
---

# もちふぃった～による非対応衣装の設定（v1.7以前）

:::info

このページはv1.7以前の内容です。v2.0をお使いの方は[もちふぃった～](../advanced/mochifitter.md)をご覧ください。

:::

ルーガン族用もちふぃった～プロファイルを使用することで、[もちふぃった～](https://yamirin.booth.pm/items/7657840)で非対応衣装（その衣装用の逆変換プロファイルがあることが前提）をルーガン族に着せることが可能です。

## 注意点

v0.2で以下の問題はおおよそ解決されました。

現在(v0.1)のプロファイルには以下の既知の問題があります。

- 肩回り、胸周りのメッシュが貫通しやすいです。
- 手袋などがうまく変換されません。

これがルーガン族アバター由来の問題なのか、もちふぃった～特有の問題かまだ判別できていないため、完璧な変換はできていません。ざっくりとした変換であると思ってください。



## 使用方法

詳細な使い方はもちふぃった～のドキュメントを参照してください。

### 1. 各パッケージの導入

- ルーガン族本体
- もちふぃった～
- ルーガン族もちふぃった～プロファイル
- 着せたい衣装パッケージ
- 着せたい衣装のもちふぃった～逆方向プロファイル

をインポートします。

### 2. 衣装の変換

ここでは、[珍飯亭共通素体『エンジニアツナギ』](https://booth.pm/ja/items/6030643)を例に変換の流れを説明します。こちらの逆変換プロファイルは[こちら](https://booth.pm/ja/items/7664825)から入手できます。

また追加で

- [Modular Avatar](https://modular-avatar.nadena.dev/)
- [AAO: Avatar Optimizer](https://vpm.anatawa12.com/avatar-optimizer/)

も`VCC`や`ALCOM`で事前にプロジェクトにインポートしてください。

ツールバーから`Tools` > `Mochifitter`を選択して、`MochiFitter`ウィンドウを開きます。

![](mochifitter_2026-02-01-14-55-55.png)

**初回は、Blenderとアドオンのインストールが促されます。インストールを行ってください。**

![](mochifitter_2026-02-01-16-42-09.png)

インストールが完了したら、`Outfit to Convert`に変換したい衣装を設定します。今回は`Assets/TinmeshiTei/Cloths/Coverall2/Prefab/Coverall2_ClothOffGimmic.prefab`を設定しました。

- `変換先アバター / Target Avatar` に `Lugharian`
- `衣装元アバター / Source Avatar` に `TinmeshiTeiBody`

を選択します。`衣装元アバター / Source Avatar`は変換したい衣装元のアバターによって変わります。

![](mochifitter_2026-02-01-15-01-44.png)

それ以外は変更せずに、`Execute Retargeting`を実行します。

暫くすると衣装の変換が完了します。

### 3. 衣装を着せる

まず、着せたいルーガン族の`ExportAvatar`プレハブをシーンに配置します。服を着せていない状態のルーガン族を事前に作成しておくと良いです。

### v0.2での追加設定事項

v0.2で生成動作が変わりました。v0.2で変換した衣装は**初期ポーズが異なった状態で生成されます**。

![](mochifitter_2026-02-02-01-39-27.png)

衣装の`Armature`に移動し、`MA Merge Armature`で`位置を元アバターに合わせてリセット`を展開し、すべてにチェックを入れて`実行`を押します。
もし`MA Merge Armature`が無い場合は`Add Component`で追加してください。

![](mochifitter_2026-02-02-01-42-22.png)


![](mochifitter_2026-02-02-01-42-50.png)

これでポーズが合います。

--- 以下 v0.1共通

![](mochifitter_2026-02-01-15-11-10.png)

次に、変換された衣装プレハブをシーンのアバター直下にD＆Dで配置します。

![](mochifitter_2026-02-01-15-12-18.png)

ルーガン族の体格を変更している場合は調整が必要です。
まず、エクスポートしたルーガン族の`save.json`を開きます。

![](mochifitter_2026-02-01-15-15-48.png)

JSONファイルの中から、`Massive`、`Slim`、`Belly`の項目を見つけます。そして、それぞれの`floatParameter`の値をメモします。

このアバターの場合は、

- Massive : 0.085
- Slim : 0.0
- Belly : 1.0

です。

そして**この値を100倍**し、衣装の各メッシュの`BlendShapes`の`defShape.Massive`、`defShape.Slim`、`defShape.Belly`に値をセットします。

- `defShape.Massive` : 8.5
- `defShape.Slim` : 0
- `defShape.Belly` : 100

![](mochifitter_2026-02-01-15-21-44.png)

全てを設定すると以下のような感じになります。

![](mochifitter_2026-02-01-15-23-30.png)

ここまでで着せる作業はいったん完了です。

## 4. (オプション)貫通の修正

![](mochifitter_2026-02-01-15-29-58.png)

図１ : 腕を下すと肩回りに素体の貫通が見られる。

![](mochifitter_2026-02-01-15-31-24.png)
図2 : 手袋から指がずれている。

v0.1の既知の問題や、衣装によっては貫通などの問題が発生する場合があります。その場合の簡単な修正方法について解説します。
ここでは、貫通箇所のモデルを`AAO Remove Mesh By Box`という`AAO`の機能で消去する方法を解説します。

`Body`メッシュを選択し、`Add Component`で`AAO Remove Mesh By Box`を選択します。

![](mochifitter_2026-02-01-15-29-16.png)

`Edit This Box`を選択し、消去したい肩回りにボックスを移動させます。

![](mochifitter_2026-02-01-15-35-00.png)

`+`ボタンを押してボックスを追加し、X軸を反転して反対側も消します。

![](mochifitter_2026-02-01-15-36-17.png)

同じような要領で不要なメッシュを消しておきます。

![](mochifitter_2026-02-01-15-37-25.png)

貫通を修正することができました。

![](mochifitter_2026-02-01-15-38-41.png)
