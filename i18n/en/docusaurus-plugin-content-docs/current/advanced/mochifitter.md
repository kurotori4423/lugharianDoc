---
sidebar_position: 3
slug: /mochifitter
---

# Mochifitter

With [Mochifitter](https://yamirin.booth.pm/items/7657840) and the Lugharian profile, you can dress Lugharian in outfits made for other avatars.

:::info

This page describes profile v1.0 for v2.0. You can get it on BOOTH: [Mochifitter profile for Lugharian](https://kurotori.booth.pm/items/7937127).

Do not use the v0.1 or v0.2 profile with the v2.0 body. If you use v1.7 or earlier, see the [steps for v1.7 and earlier](../v1/mochifitter.md).

:::

## Types of Profile

|Type|What it does|Installation|
|---|---|---|
|Standard|Dresses Lugharian in outfits made for other avatars|Required|
|Reverse conversion|Dresses other avatars in Lugharian outfits|Add only if you need it|

The reverse conversion profile uses data from the standard profile, so it does not work on its own.

Both work with Wolf and BigCat. They do not support the v1.7 or earlier body.

## Requirements

- Mochifitter ver.77 (the version we tested)
- [Lugharian profile](https://kurotori.booth.pm/items/7937127) v1.0
- The outfit you want to use, and the packages it needs (such as lilToon and Modular Avatar)
- To dress Lugharian: the Lugharian v2.0 base product (Wolf or BigCat), and the reverse conversion profile for the avatar the outfit was made for

Use Super MochiFitter in Mochifitter for the conversion. The older method that uses Blender is not supported.

## Installing the Profile

1. Add Mochifitter and the other items listed above to your Unity project.
2. Import `Lugharian_v2.0_Mochifitter_Profile_v1.0.unitypackage`.
3. If you also want reverse conversion, import `Lugharian_v2.0_Mochifitter_ReverseProfile_v1.0.unitypackage` next.
4. If the Mochifitter window was open, close it and open it again.

:::warning

The files have the same names as those in v0.1 and v0.2. Importing them into the same project overwrites the old ones.

:::

## Dressing Lugharian in Outfits for Other Avatars

### Converting the Outfit

1. In Unity, open `Tools` > `MochiFitter`.
2. Set the outfit prefab you want to convert.
3. Set **変換先アバター** (Target Avatar) to `Lugharian`.
4. Set **衣装元アバター** (Source Avatar) to the avatar the outfit was made for.
5. If the base avatar FBX is empty, set it to `Assets/Lugharian/Base/Models/BodyBase.fbx`.
6. Run the conversion.

For details, see the guide included with Mochifitter.

### Putting the Outfit On

1. Make a Lugharian body and place it in the scene, as described in [Modular Avatar Workflow](modular_avatar.md#making-the-body).
2. Place the converted outfit prefab directly under the avatar.

### Matching the Body Shape

If you changed the body shape with `Slim`, `Massive`, or `Belly`, match the outfit to it.

1. Open `save.json` in the folder of the assembled avatar.
2. Find the `floatParameter` values of `Slim`, `Massive`, and `Belly`.
3. Multiply each value by 100, and enter it in the `defShape` with the same name under `BlendShapes` on each outfit mesh.

For example, if the `floatParameter` of `Slim` is `0.5`, set `defShape.Slim` to `50`.

## Dressing Other Avatars in Lugharian Outfits (Reverse Conversion)

In addition to the standard and reverse conversion profiles, you need the FBX and the profile of the target avatar.

1. Set `defShape.Slim`, `defShape.Massive`, and `defShape.Belly` of the Lugharian outfit to `0`.
2. In Unity, open `Tools` > `MochiFitter` and set the outfit prefab.
3. Set **衣装元アバター** (Source Avatar) to `Lugharian`, and **変換先アバター** (Target Avatar) to the avatar you want to dress.
4. Run the conversion, and place the resulting prefab directly under the target avatar.

:::warning Limitations of reverse conversion

- With tight clothes such as T-shirts, the outer chest or the sides of the body may show through, and you may need to fix them by hand.
- The body shape keys (`Slim`, `Massive`, and `Belly`) are not supported.
- Beryl is the only target avatar we have tested.

:::

## If the Body Shows Through the Outfit

Depending on the outfit and pose, parts of the body may show through. On Lugharian, this can happen around the base of the claws and the chest fur.

You can remove parts of the body hidden by the outfit with `AAO Remove Mesh By Box` from AAO: Avatar Optimizer. See the images in the [steps for v1.7 and earlier](../v1/mochifitter.md#4-optional-fix-clippingintersection).
