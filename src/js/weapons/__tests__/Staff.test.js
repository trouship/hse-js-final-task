import Staff from '../Staff.js';
import Weapon from '../Weapon.js';

describe('Staff', () => {
  test('наследуется от Weapon и имеет верные характеристики', () => {
    const staff = new Staff();

    expect(staff).toBeInstanceOf(Weapon);
    expect(staff.name).toBe('Посох');
    expect(staff.attack).toBe(8);
    expect(staff.durability).toBe(300);
    expect(staff.initDurability).toBe(300);
    expect(staff.range).toBe(2);
  });
});
