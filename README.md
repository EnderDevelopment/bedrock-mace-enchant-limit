# BedrockMaceEnchantLimit — Mace Enchant Cap Add-on for Minecraft Bedrock Edition

BedrockMaceEnchantLimit is a Minecraft Bedrock Edition add-on (behavior pack with a script module) that caps the damage enchantments of the mace: Density is limited to level 3 and Breach is limited to level 3, while every other enchantment — including Mending, Wind Burst, Unbreaking, and all others — is left completely unlimited. The add-on uses the official Bedrock scripting API to periodically check each player's main hand, so any mace that somehow ends up with Density or Breach above level 3 (for example through commands, loot, or creative mode) is automatically reduced to the allowed level the moment it is held, and the player receives a chat warning explaining which enchantment was reduced.

## Install

1. Download the packed `.mcaddon` file from the release page or the marketplace.
2. Open the `.mcaddon` file on a device running Minecraft Bedrock Edition (Windows, Android, iOS, or console via marketplace import). Minecraft imports the behavior pack automatically.
3. Create or edit a world and go to the **Behavior Packs** section.
4. Activate **Mace Enchant Cap** for that world.
5. If your game version prompts for it, enable the **Beta APIs** experiment in the world's Experiments settings.
6. Requires Minecraft Bedrock Edition 1.26.40 or newer.

## Use

1. Start the world with the behavior pack enabled. No configuration or commands are needed.
2. Hold a mace in your main hand. A script runs every 10 ticks (0.5 seconds) and checks the held item.
3. If the mace has Density or Breach above level 3, the level is automatically reduced to 3 and a yellow chat message notifies the player, for example: Density was reduced to level 3 on your mace.
4. All other enchantments on the mace — such as Mending, Wind Burst, or Unbreaking — are preserved exactly as they were, at any level.
5. The cap applies only while the mace is held in the main hand; enchanting itself is not blocked, only over-leveled damage enchantments are corrected on the held mace.

Notes:
- Works on the main-hand mace only.
- Only Density and Breach are capped; nothing else is restricted.
- Enchantments that are already at or below level 3 are never touched.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/177b3abf-62eb-440c-87e5-93ca0f156fc3?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=177b3abf-62eb-440c-87e5-93ca0f156fc3
