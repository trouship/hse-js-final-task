import Axe from '../Axe.js';
import Sword from '../Sword.js';

describe('Axe', () => {
  test('наследуется от Sword и обновляет durability и initDurability', () => {
    const axe = new Axe();

    expect(axe).toBeInstanceOf(Sword);
    expect(axe.name).toBe('Секира');
    expect(axe.attack).toBe(27);
    expect(axe.durability).toBe(800);
    expect(axe.initDurability).toBe(800);
    expect(axe.range).toBe(1);
  });
});
