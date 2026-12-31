import { world, system, EnchantmentTypes } from "@minecraft/server";

// Damage enchantments that are capped on the mace.
const CAPS = {
  "minecraft:density": 3,
  "minecraft:breach": 3
};

// Enchantments that are never limited: mending, wind burst, unbreaking, etc.

function capEnchantments(player, item) {
  const enchantable = item.getComponent("minecraft:enchantments");
  if (!enchantable) return;

  let changed = false;
  const kept = [];

  for (const ench of enchantable.getEnchantments()) {
    const id = ench.type.id;
    const cap = CAPS[id];

    if (cap !== undefined && ench.level > cap) {
      kept.push({ type: ench.type, level: cap });
      changed = true;
      player.sendMessage(
        `§e[Mace Enchant Cap] §c${id.replace("minecraft:", "")} §ewas reduced to level §c${cap}§e on your mace.`
      );
    } else {
      kept.push({ type: ench.type, level: ench.level });
    }
  }

  if (!changed) return;

  // Rebuild the enchantment list with the capped levels,
  // keeping every other enchantment untouched.
  enchantable.setEnchantments(kept);
}

function checkPlayer(player) {
  const equippable = player.getComponent("minecraft:equippable");
  if (!equippable) return;

  let item;
  try {
    item = equippable.getEquipment("Mainhand");
  } catch (e) {
    return;
  }
  if (!item || item.typeId !== "minecraft:mace") return;

  try {
    capEnchantments(player, item);
  } catch (e) {
    console.warn(`[Mace Enchant Cap] Failed to process mace: ${e}`);
  }
}

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    checkPlayer(player);
  }
}, 10);
