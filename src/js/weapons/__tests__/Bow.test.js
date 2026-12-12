import Bow from '../Bow.js';
import Weapon from '../Weapon.js';

describe('Bow', () => {
  test('наследуется от Weapon и имеет верные характеристики', () => {
    const bow = new Bow();

    expect(bow).toBeInstanceOf(Weapon);
    expect(bow.name).toBe('Лук');
    expect(bow.attack).toBe(10);
    expect(bow.durability).toBe(200);
    expect(bow.initDurability).toBe(200);
    expect(bow.range).toBe(3);
  });
});
