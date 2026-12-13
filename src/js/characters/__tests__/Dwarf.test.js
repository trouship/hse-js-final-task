import Dwarf from '../Dwarf.js';
import Warrior from '../Warrior.js';
import Axe from '../../weapons/Axe.js';
import Knife from '../../weapons/Knife.js';
import Arm from '../../weapons/Arm.js';

describe('Dwarf', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('наследуется от Warrior и имеет верные характеристики', () => {
    const dwarf = new Dwarf(6, 'Гимли');

    expect(dwarf).toBeInstanceOf(Warrior);
    expect(dwarf.life).toBe(130);
    expect(dwarf.initLife).toBe(130);
    expect(dwarf.magic).toBe(20);
    expect(dwarf.speed).toBe(2);
    expect(dwarf.attack).toBe(15);
    expect(dwarf.agility).toBe(5);
    expect(dwarf.luck).toBe(20);
    expect(dwarf.description).toBe('Гном');
    expect(dwarf.weapon).toBeInstanceOf(Axe);
  });

  test('каждый шестой полученный удар наносит половинный урон при getLuck() > 0.5', () => {
    const dwarf = new Dwarf(0, 'Гимли');
    jest.spyOn(dwarf, 'getLuck').mockReturnValue(0.6);

    for (let i = 0; i < 5; i += 1) {
      dwarf.takeDamage(10);
    }
    expect(dwarf.life).toBe(80);

    dwarf.takeDamage(20);
    expect(dwarf.life).toBe(70);
  });

  test('каждый шестой полученный удар наносит полный урон при getLuck() <= 0.5', () => {
    const dwarf = new Dwarf(0, 'Гимли');
    jest.spyOn(dwarf, 'getLuck').mockReturnValue(0.5);

    for (let i = 0; i < 5; i += 1) {
      dwarf.takeDamage(10);
    }
    expect(dwarf.life).toBe(80);

    dwarf.takeDamage(20);
    expect(dwarf.life).toBe(60);
  });

  test('меняет оружие по цепочке Axe -> Knife -> Arm', () => {
    const dwarf = new Dwarf(0, 'Гимли');

    dwarf.weapon.takeDamage(1000);
    dwarf.checkWeapon();
    expect(dwarf.weapon).toBeInstanceOf(Knife);

    dwarf.weapon.takeDamage(1000);
    dwarf.checkWeapon();
    expect(dwarf.weapon).toBeInstanceOf(Arm);
  });
});
