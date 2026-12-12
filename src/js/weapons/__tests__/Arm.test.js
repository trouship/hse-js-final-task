import Arm from '../Arm.js';
import Weapon from '../Weapon.js';

describe('Arm', () => {
  test('наследуется от Weapon и имеет верные характеристики', () => {
    const arm = new Arm();

    expect(arm).toBeInstanceOf(Weapon);
    expect(arm.name).toBe('Рука');
    expect(arm.attack).toBe(1);
    expect(arm.durability).toBe(Infinity);
    expect(arm.initDurability).toBe(Infinity);
    expect(arm.range).toBe(1);
  });

  test('не ломается при получении урона', () => {
    const arm = new Arm();

    arm.takeDamage(20);
    expect(arm.durability).toBe(Infinity);
    expect(arm.getDamage()).toBe(1);
    expect(arm.isBroken()).toBe(false);
  });
});
