export default {
  base: 'ninja/pack/',
  tile: 16,
  maxHp: 6,
  startHearts: 3,
  startWeapon: 'stick',
  sheets: {
    floor: 'Backgrounds/Tilesets/TilesetFloor.png',
    nature: 'Backgrounds/Tilesets/TilesetNature.png'
  },
  themes: {
    village: {main: [['floor', 0, 0]], alt: [['floor', 1, 0]], path: [['floor', 2, 0]], props: [['nature', 0, 0, 1, 2]], density: .62, gate: null},
    forest: {main: [['floor', 0, 0]], alt: [['floor', 1, 0]], path: [['floor', 2, 0]], props: [['nature', 0, 0, 1, 2]], density: .52, gate: null},
    market: {main: [['floor', 0, 0]], alt: [['floor', 1, 0]], path: [['floor', 2, 0]], props: [['nature', 0, 0, 1, 2]], density: .66, gate: null},
    restaurant: {main: [['floor', 0, 0]], alt: [['floor', 1, 0]], path: [['floor', 2, 0]], props: [['nature', 0, 0, 1, 2]], density: .64, gate: null},
    mountain: {main: [['floor', 0, 0]], alt: [['floor', 1, 0]], path: [['floor', 2, 0]], props: [['nature', 0, 0, 1, 2]], density: .56, gate: null}
  },
  hero: {src: 'Actor/Characters/NinjaBlue/SpriteSheet.png', fw: 16, fh: 16, dir: {down: 0, up: 1, left: 2, right: 3}, walkFrames: 4, attackRow: 4},
  npcs: {
    sita: {src: 'Actor/Characters/Villager/SpriteSheet.png', fw: 16, fh: 16, dir: {down: 0, up: 1, left: 2, right: 3}},
    bikash: {src: 'Actor/Characters/Hunter/SpriteSheet.png', fw: 16, fh: 16, dir: {down: 0, up: 1, left: 2, right: 3}},
    maya: {src: 'Actor/Characters/Woman/SpriteSheet.png', fw: 16, fh: 16, dir: {down: 0, up: 1, left: 2, right: 3}},
    hari: {src: 'Actor/Characters/OldMan/SpriteSheet.png', fw: 16, fh: 16, dir: {down: 0, up: 1, left: 2, right: 3}},
    pemba: {src: 'Actor/Characters/Monk/SpriteSheet.png', fw: 16, fh: 16, dir: {down: 0, up: 1, left: 2, right: 3}}
  },
  enemies: {
    e1: {src: 'Actor/Monsters/Slime/Slime.png', fw: 16, fh: 16, frames: 4},
    e2: {src: 'Actor/Monsters/Snake/Snake.png', fw: 16, fh: 16, frames: 4},
    e3: {src: 'Actor/Monsters/Bamboo/Bamboo.png', fw: 16, fh: 16, frames: 4},
    e4: {src: 'Actor/Monsters/Skull/Skull.png', fw: 16, fh: 16, frames: 4},
    e5: {src: 'Actor/Monsters/Cyclope/Cyclope.png', fw: 16, fh: 16, frames: 4}
  },
  weapons: {
    stick: {label: 'Lauro', dmg: 1, range: 10, icon: 'Items/Weapons/Stick/Sprite.png', hand: 'Items/Weapons/Stick/SpriteInHand.png'},
    sword: {label: 'Talwar', dmg: 2, range: 12, icon: 'Items/Weapons/Sword/Sprite.png', hand: 'Items/Weapons/Sword/SpriteInHand.png'},
    katana: {label: 'Katana', dmg: 3, range: 13, icon: 'Items/Weapons/Katana/Sprite.png', hand: 'Items/Weapons/Katana/SpriteInHand.png'},
    axe: {label: 'Bancharo', dmg: 4, range: 12, icon: 'Items/Weapons/Axe/Sprite.png', hand: 'Items/Weapons/Axe/SpriteInHand.png'},
    hammer: {label: 'Hathauda', dmg: 5, range: 12, icon: 'Items/Weapons/Hammer/Sprite.png', hand: 'Items/Weapons/Hammer/SpriteInHand.png'},
    lance: {label: 'Bhala', dmg: 5, range: 18, icon: 'Items/Weapons/Lance/Sprite.png', hand: 'Items/Weapons/Lance/SpriteInHand.png'},
    sai: {label: 'Sai', dmg: 7, range: 14, icon: 'Items/Weapons/Sai/Sprite.png', hand: 'Items/Weapons/Sai/SpriteInHand.png'}
  },
  ui: {heart: null},
  music: {village: null, forest: null, market: null, restaurant: null, mountain: null},
  sfx: {swing: null, hit: null, kill: null, hurt: null, die: null, talk: null, heart: null, gift: null, huh: null, gate: null, win: null}
};
