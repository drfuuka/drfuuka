/** The merge ladder of Merge A Monster, tier 1 to 40. */
export const monsters = [
  "Slime", "Blob", "Ooze", "Crawler", "Lurker", "Grunt", "Brute", "Golem", "Nymph", "Carapace",
  "Reaver", "Scourge", "Tyrant", "Titan", "Colossus", "Kaiju", "Devourer", "Bulwark", "Juggernaut", "Warden",
  "Monolith", "Cerberus", "Tribunal", "Myriad", "Sovereign", "Wyvern", "Seraph", "Tempest", "Empyrean", "Eidolon",
  "Wraith", "Revenant", "Umbra", "Archon", "Nexus", "Orrery", "Aeon", "Lumen", "Corona", "Apex",
] as const;

export const topTier = monsters.length;

export const monsterName = (tier: number) => monsters[tier - 1];
export const monsterImage = (tier: number) => `/media/monsters/${String(tier).padStart(2, "0")}.webp`;
