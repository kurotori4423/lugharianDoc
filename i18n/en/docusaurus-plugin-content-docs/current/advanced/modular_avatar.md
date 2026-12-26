---
sidebar_position: 2
slug: /ma_presets
---

# Modular Avatar Workflow

This page explains how to dress an assembled avatar using [Modular Avatar](https://modular-avatar.nadena.dev/). You can change outfits while keeping your own texture and material edits, and switch outfits from the Expression Menu in VRChat. It is intended for intermediate and advanced users.

If you use v1.7, see the [v1.7 steps](../v1/modular_avatar.md).

:::info Available prefabs

You can use the prefabs for the default outfit, fundoshi, and body fur included with the base products. To use outfits sold separately, import their v2.0 UnityPackages. The README of each product lists where its prefabs are. Some images are from v1.7.

<V2Pending of="outfits">

The v2.0 versions of some outfits are still in preparation. See the [Product List](../products/list.md) for their status.

</V2Pending>

:::

## Making the Body

1. In the generator app, create a character with the outfit parts removed, and save the save data.
2. In Unity, open `Tools` > `Avatar Assembly` > `セーブデータから組み立て` (Assemble from save data) and choose the save data.
3. Turn on **Modular Avatar 用の素体として出力** (Output as a body for Modular Avatar), then press `組み立てる` (Assemble).
4. Place the resulting prefab in a new scene.

With this setting, meshes are not combined, and areas under outfits are not made transparent. You can apply your own textures and materials to the body.

## Adding an Outfit

Add a prefab from the `MA_Prefabs` folder of each outfit directly under the avatar in the scene.

|Contents|Prefab|
|---|---|
|Default outfit|`Assets/Lugharian/Wear_DefaultWear/MA_Prefabs/DefaultWear_MA`|
|Fundoshi|`Assets/Lugharian/Wear_Hundoshi/MA_Prefabs/MA_Hundoshi`|
|Menu to toggle body fur|`Assets/Lugharian/Base/MA_Prefabs/MA_BodyFur`|

![Adding an outfit prefab](../img/ma_presets_2026-04-09-13-45-53.png)

## Matching the Body Shape

If the outfit does not match the body shape, run `Auto Adjust` on the `Auto Body Adjuster Root` or `Auto Body Adjuster` component of the outfit prefab.

![Running Auto Adjust](../img/ma_presets_2026-04-09-13-48-09.png)

The outfit blend shapes are adjusted to match the avatar's body shape.

![The adjusted outfit](../img/ma_presets_2026-04-09-13-48-50.png)

The outfit is now set up, and you can upload the avatar as usual.
