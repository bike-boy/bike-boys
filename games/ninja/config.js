const N = 'nature';
const ch = name => ({src: 'Actor/Character/' + name + '/SpriteSheet.png', fw: 16, fh: 16, dir: {down: 0, up: 1, left: 2, right: 3}, walkFrames: 4, attackRow: 4});
const mon = (path) => ({src: 'Actor/Monster/' + path, fw: 16, fh: 16, dir: {down: 0, up: 1, left: 2, right: 3}, frames: 4});
const wpn = (label, dir, dmg, range) => ({label, dmg, range, icon: 'Items/WeaponCharacter/' + dir + '/Sprite.png', hand: 'Items/WeaponCharacter/' + dir + '/SpriteInHand.png'});

export default {
  base: 'games/ninja/assets/Ninja Adventure - Asset Pack/Ninja Adventure - Asset Pack/',
  tile: 16,
  maxHp: 6,
  startHearts: 3,
  startWeapon: 'stick',
  sheets: {
    floor: 'Backgrounds/Tilesets/TilesetFloor.png',
    nature: 'Backgrounds/Tilesets/TilesetNature.png'
  },
  themes: {
    village: {
      main: [['floor', 0, 12]], alt: [['floor', 2, 12], ['floor', 3, 11], ['floor', 4, 12]], path: [['floor', 1, 8]],
      props: [[N, 0, 0, 2, 2], [N, 16, 0, 2, 2], [N, 18, 0, 2, 2], [N, 14, 0, 2, 2], [N, 3, 18, 3, 3], [N, 7, 12, 1, 1], [N, 5, 13, 1, 1]],
      deco: [[N, 0, 11, 1, 1], [N, 1, 11, 1, 1], [N, 3, 11, 1, 1], [N, 6, 11, 1, 1], [N, 0, 10, 1, 1], [N, 2, 10, 1, 1]],
      density: .6, flag: ['Backgrounds/Animated/Flag/FlagRed16x16.png', 'Backgrounds/Animated/Flag/FlagGray16x16.png']
    },
    forest: {
      main: [['floor', 11, 12]], alt: [['floor', 13, 12], ['floor', 14, 12], ['floor', 15, 12]], path: [['floor', 12, 8]],
      props: [[N, 2, 0, 2, 2], [N, 0, 0, 2, 2], [N, 6, 0, 2, 2], [N, 4, 0, 2, 2], [N, 4, 13, 1, 1], [N, 6, 13, 1, 1]],
      deco: [[N, 1, 10, 1, 1], [N, 4, 10, 1, 1], [N, 2, 11, 1, 1], [N, 8, 11, 1, 1]],
      density: .5, flag: ['Backgrounds/Animated/Flag/FlagGreen16x16.png', 'Backgrounds/Animated/Flag/FlagGray16x16.png']
    },
    market: {
      main: [['floor', 11, 19]], alt: [['floor', 13, 19], ['floor', 14, 19], ['floor', 15, 19]], path: [['floor', 1, 1]],
      props: [[N, 14, 0, 2, 2], [N, 0, 18, 3, 3], [N, 8, 12, 1, 1], [N, 11, 13, 1, 1], [N, 5, 13, 1, 1]],
      deco: [[N, 8, 11, 1, 1], [N, 6, 11, 1, 1], [N, 3, 10, 1, 1]],
      density: .64, flag: ['Backgrounds/Animated/Flag/FlagYellow16x16.png', 'Backgrounds/Animated/Flag/FlagGray16x16.png']
    },
    restaurant: {
      main: [['floor', 0, 5]], alt: [['floor', 2, 5], ['floor', 3, 5], ['floor', 4, 5]], path: [['floor', 1, 1]],
      props: [[N, 9, 18, 3, 3], [N, 18, 0, 2, 2], [N, 4, 13, 1, 1], [N, 12, 13, 1, 1]],
      deco: [[N, 9, 11, 1, 1], [N, 3, 11, 1, 1]],
      density: .62, flag: ['Backgrounds/Animated/Flag/FlagBrown16x16.png', 'Backgrounds/Animated/Flag/FlagGray16x16.png']
    },
    mountain: {
      main: [['floor', 1, 15]], alt: [['floor', 8, 15], ['floor', 8, 16]], path: [['floor', 11, 19]],
      props: [[N, 8, 0, 2, 2], [N, 10, 0, 2, 2], [N, 12, 0, 2, 2], [N, 6, 18, 3, 3], [N, 4, 12, 1, 1], [N, 5, 12, 1, 1], [N, 10, 13, 1, 1]],
      deco: [[N, 9, 12, 1, 1], [N, 8, 13, 1, 1], [N, 9, 13, 1, 1]],
      density: .55, flag: ['Backgrounds/Animated/Flag/FlagWhite16x16.png', 'Backgrounds/Animated/Flag/FlagGray16x16.png']
    }
  },
  hero: ch('NinjaBlue'),
  npcs: {sita: ch('Woman'), bikash: ch('Hunter'), maya: ch('Villager3'), hari: ch('OldMan'), pemba: ch('Monk')},
  enemies: {e1: mon('Slime/Slime.png'), e2: mon('Snake/Snake.png'), e3: mon('Mushroom/mushroom.png'), e4: mon('Skull/SpriteSheet.png'), e5: mon('Cyclope/SpriteSheet.png')},
  weapons: {
    stick: wpn('Lauro', 'Stick', 1, 10),
    sword: wpn('Talwar', 'Sword', 2, 12),
    katana: wpn('Katana', 'Katana', 3, 13),
    axe: wpn('Bancharo', 'Axe', 4, 12),
    hammer: wpn('Hathauda', 'Hammer', 5, 12),
    lance: wpn('Bhala', 'Lance', 5, 18),
    sai: wpn('Sai', 'Sai', 7, 14)
  },
  ui: {heart: 'Ui/Receptacle/Heart.png'},
  music: {
    village: 'Audio/Musics/36 - Village.ogg', forest: 'Audio/Musics/37 - Dark Forest.ogg', market: 'Audio/Musics/20 - Good Time.ogg',
    restaurant: 'Audio/Musics/27 - Chill.ogg', mountain: 'Audio/Musics/19 - Ascension.ogg'
  },
  sfx: {
    swing: 'Audio/Sounds/Whoosh & Slash/Slash.wav', hit: 'Audio/Sounds/Hit & Impact/Hit1.wav', kill: 'Audio/Sounds/Hit & Impact/Impact.wav',
    hurt: 'Audio/Sounds/Hit & Impact/Hit5.wav', die: 'Audio/Jingles/GameOver.wav', talk: 'Audio/Sounds/Voice/Voice1.wav',
    heart: 'Audio/Sounds/Bonus/PowerUp1.wav', gift: 'Audio/Jingles/LevelUp1.wav', huh: 'Audio/Sounds/Menu/Cancel.wav',
    gate: 'Audio/Jingles/Secret1.wav', win: 'Audio/Jingles/Success1.wav'
  }
};
