---
sidebar_position: 5
---

# Frequently Asked Questions

If you use v1.7 or earlier, see the [FAQ for v1.7 and Earlier](v1/faq.mdx).

## Can I change outfits from the Expression Menu?

Yes. Make a body for Modular Avatar and add outfit prefabs to it. See the [Modular Avatar Workflow](advanced/modular_avatar.md) for the steps.

To use outfits sold separately, import their v2.0 UnityPackages.

<V2Pending of="outfits">

:::info Outfits sold separately

The v2.0 versions of some outfits are still in preparation. Until they are released, you can use the default outfit and fundoshi included with the base products. See the [Product List](products/list.md) for their status.

:::

</V2Pending>

## Can I output clothing parts separately?

Yes. In the Unity assembly tool, turn off **パーツのメッシュを結合する** (Combine part meshes) to keep each part as a separate mesh.

If you plan to remove or toggle outfits later, also turn off **衣装で隠れる部分を透明にする(アルファ合成)** (Hide areas covered by outfits). If you leave it on, the hidden areas stay transparent when the outfit is removed.

See the [Usage Guide](usage.mdx#creating-the-avatar-with-the-assembly-tool) for where to find these settings.
