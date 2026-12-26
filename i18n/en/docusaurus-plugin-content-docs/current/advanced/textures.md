---
sidebar_position: 1
---

# Extra Textures

In the **Textures** tab of the generator app, you can layer your own images to add markings, scars, tattoos, and more. They appear in both the VRM and the avatar assembled in Unity.

![The Textures tab](../img/v2/app-textures.png)

## Two Types

|Type|What it does|Image to prepare|
|---|---|---|
|Colors|Tints the white areas of the image with the color you choose. You can change the color later.|An image with the areas to tint in white|
|Details|Places the image on top of everything, including shading, with its own colors and transparency.|A PNG with a transparent background|

Each image must match the UV layout of the texture it is applied to.

## Adding a Color

1. Press **Add color**.
2. Choose a color with the color button.
3. Choose the texture to apply it to from **Add target and image**.
4. Choose your image.

If you add several targets to one color, you can change the color of areas such as the body and head together. Colors lower in the list are painted on top. Drag the left handle to reorder them.

## Adding a Detail

1. Press **Add detail**.
2. Choose the texture to apply it to from **Add target and image**.
3. Choose your image.

## Saving and Presets

The images and settings are included in the save data you export with **Save**. You don't need to keep the original image files alongside it.

You can export each color or detail as a preset, then add it to another character with **Load presets**.

:::warning Work in progress (WIP)

Templates for drawing images and examples are being prepared.

:::
