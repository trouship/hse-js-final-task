import Knife from '../Knife.js';
import Weapon from '../Weapon.js';

describe('Knife', () => {
  test('наследуется от Weapon и имеет верные характеристики', () => {
    const knife = new Knife();

    expect(knife).toBeInstanceOf(Weapon);
    expect(knife.name).toBe('Нож');
    expect(knife.attack).toBe(5);
    expect(knife.durability).toBe(300);
    expect(knife.initDurability).toBe(300);
    expect(knife.range).toBe(1);
  });
});
