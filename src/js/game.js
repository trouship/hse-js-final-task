import Warrior from './characters/Warrior.js';
import Archer from './characters/Archer.js';
import Mage from './characters/Mage.js';
import Dwarf from './characters/Dwarf.js';
import Crossbowman from './characters/Crossbowman.js';
import Demiurge from './characters/Demiurge.js';

const createDefaultPlayers = () => [
  new Warrior(0, 'Алёша Попович'),
  new Archer(2, 'Леголас'),
  new Mage(4, 'Гендальф'),
  new Dwarf(6, 'Гимли'),
  new Crossbowman(8, 'Увар'),
  new Demiurge(10, 'Демиург'),
];

export default function play(players = createDefaultPlayers()) {
  const getAlivePlayers = () => players.filter((player) => !player.isDead());

  let turnCounter = 0;
  while (getAlivePlayers().length > 1) {
    turnCounter += 1;
    console.log(`\nХод ${turnCounter}`);
    console.log(`В живых: ${getAlivePlayers().map((player) => player.name).join(', ')}`);

    players.forEach((player) => {
      if (!player.isDead() && getAlivePlayers().length > 1) {
        player.turn(players);
      }
    });
  }

  const winner = getAlivePlayers()[0] ?? null;
  if (winner) {
    console.log(`Победитель: ${winner.name}`);
  }
  return winner;
}
