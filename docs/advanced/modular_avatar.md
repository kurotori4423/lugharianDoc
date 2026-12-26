---
sidebar_position: 2
slug: /ma_presets
---

# Modular Avatarワークフロー

[Modular Avatar](https://modular-avatar.nadena.dev/)を使って、組み立てたアバターに衣装を着せる方法です。素体のテクスチャやマテリアルを改変したまま衣装を変えたり、VRChatのExpression Menuで衣装を切り替えたりできます。アバター改変の中級者以上を対象にしています。

v1.7をお使いの方は[v1.7以前の手順](../v1/modular_avatar.md)をご覧ください。

:::info 使えるプレハブ

本体に入っている標準衣装・褌・体毛のプレハブを使えます。別売り衣装は、v2.0用のUnityPackageをインポートすると使えます。プレハブの場所は、各商品のREADMEに載っています。画像の一部はv1.7のものです。

<V2Pending of="outfits">

別売り衣装には、v2.0対応版が準備中のものがあります。公開状況は[商品一覧](../products/list.md)をご覧ください。

</V2Pending>

:::

## 素体をつくる

1. ジェネレーターアプリで、衣装のパーツを外したキャラクターを作り、セーブデータを保存します。
2. Unityで`Tools` > `Avatar Assembly` > `セーブデータから組み立て`を開き、セーブデータを選びます。
3. **Modular Avatar 用の素体として出力**をオンにして、`組み立てる`を押します。
4. できたプレハブを、新しいシーンに配置します。

この設定では、メッシュは結合されず、衣装に隠れる部分も透明になりません。素体には、独自のテクスチャやマテリアルを設定できます。

## 衣装を着せる

各衣装フォルダの`MA_Prefabs`にあるプレハブを、シーンに置いたアバターの直下に追加します。

|内容|プレハブ|
|---|---|
|標準衣装|`Assets/Lugharian/Wear_DefaultWear/MA_Prefabs/DefaultWear_MA`|
|褌|`Assets/Lugharian/Wear_Hundoshi/MA_Prefabs/MA_Hundoshi`|
|体毛のオンオフメニュー|`Assets/Lugharian/Base/MA_Prefabs/MA_BodyFur`|

![衣装プレハブの追加](../img/ma_presets_2026-04-09-13-45-53.png)

## 体格に合わせる

衣装が体格に合っていない場合は、衣装プレハブの`Auto Body Adjuster Root`または`Auto Body Adjuster`コンポーネントで、`Auto Adjust`を実行します。

![Auto Adjustの実行](../img/ma_presets_2026-04-09-13-48-09.png)

アバターの体格に合わせて、衣装のブレンドシェイプが調整されます。

![調整後の衣装](../img/ma_presets_2026-04-09-13-48-50.png)

これで衣装の設定は完了です。通常の手順でアップロードできます。
