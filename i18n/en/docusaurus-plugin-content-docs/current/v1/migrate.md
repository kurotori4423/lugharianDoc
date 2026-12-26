---
sidebar_position: 2
---

# Moving from v1.7 or Earlier to v2.0

In v2.0, the way avatars are assembled has changed significantly, and AvatarCreatorCreator is no longer used.

**We recommend creating a new project for v2.0.**

:::warning

Importing v2.0 over a project that contains v1.7 or earlier causes compile errors.

:::

## Your Existing Avatars

To keep using avatars and setup scenes made with v1.7 or earlier, leave the original project as it is. The instructions are kept in the [Usage Guide (v1.7 and Earlier)](usage.mdx).

## What Changes in v2.0

- The `Lugharian_[your base name]_Setup` scenes are not included in v2.0.
- Avatars are assembled from save data using the Unity menu `Tools` > `Avatar Assembly` > `セーブデータから組み立て` (Assemble from save data). See the [Usage Guide](../usage.mdx) for the steps.
- Save data from v1.7 or earlier cannot be used for assembly as is.
- The mobile version for Quest is not included in v2.0.
