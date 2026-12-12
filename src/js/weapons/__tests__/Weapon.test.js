import Weapon from '../Weapon.js';

describe('Weapon', () => {
  test('создаёт базовое оружие с корректными свойствами', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);

    expect(weapon.name).toBe('Старый меч');
    expect(weapon.attack).toBe(20);
    expect(weapon.durability).toBe(10);
    expect(weapon.initDurability).toBe(10);
    expect(weapon.range).toBe(1);
  });

  test('takeDamage уменьшает прочность и не опускает её ниже 0', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);

    weapon.takeDamage(5);
    expect(weapon.durability).toBe(5);

    weapon.takeDamage(50);
    expect(weapon.durability).toBe(0);
  });

  test('takeDamage и getDamage корректно работают при бесконечной прочности', () => {
    const weapon = new Weapon('Вечное оружие', 15, Infinity, 1);

    weapon.takeDamage(100);
    expect(weapon.durability).toBe(Infinity);
    expect(weapon.getDamage()).toBe(15);
    expect(weapon.isBroken()).toBe(false);
  });

  test('getDamage возвращает полный, половинный и нулевой урон', () => {
    const weapon = new Weapon('Лук', 10, 200, 3);

    expect(weapon.getDamage()).toBe(10);

    weapon.takeDamage(100);
    expect(weapon.getDamage()).toBe(10);

    weapon.takeDamage(40);
    expect(weapon.getDamage()).toBe(10);

    weapon.takeDamage(10);
    expect(weapon.getDamage()).toBe(5);

    weapon.takeDamage(150);
    expect(weapon.getDamage()).toBe(0);
  });

  test('isBroken возвращает true только при нулевой прочности', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);

    expect(weapon.isBroken()).toBe(false);
    weapon.takeDamage(10);
    expect(weapon.isBroken()).toBe(true);
  });
});
