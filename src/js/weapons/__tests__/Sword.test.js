import Sword from '../Sword.js';
import Weapon from '../Weapon.js';

describe('Sword', () => {
  test('наследуется от Weapon и имеет верные характеристики', () => {
    const sword = new Sword();

    expect(sword).toBeInstanceOf(Weapon);
    expect(sword.name).toBe('Меч');
    expect(sword.attack).toBe(25);
    expect(sword.durability).toBe(500);
    expect(sword.initDurability).toBe(500);
    expect(sword.range).toBe(1);
  });
});
