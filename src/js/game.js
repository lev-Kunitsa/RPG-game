import Archer from './characters/Archer';
import Warrior from './characters/Warrior';
import Mage from './characters/Mage';
import Dwarf from './characters/Dwarf';
import Crossbowman from './characters/Crossbowman';
import Demiurge from './characters/Demiurge';

export function createPlayers() {
  return [
    new Warrior(0, 'Воин'),
    new Archer(3, 'Лучник'),
    new Mage(6, 'Маг'),
    new Dwarf(9, 'Гном'),
    new Crossbowman(12, 'Арбалетчик'),
    new Demiurge(15, 'Демиург'),
  ];
}

export default function play(players = createPlayers(), report = console.info) {
  let alive = players.filter((player) => !player.isDead());
  let round = 0;

  while (alive.length > 1) {
    round += 1;
    const participants = alive;
    for (let i = 0; i < participants.length && alive.length > 1; i += 1) {
      const player = participants[i];
      if (!player.isDead()) {
        report(player.turn(alive), round);
        alive = alive.filter((fighter) => !fighter.isDead());
      }
    }
  }

  return alive[0] || null;
}
