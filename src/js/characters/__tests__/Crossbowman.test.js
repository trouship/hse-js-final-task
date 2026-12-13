import Crossbowman from '../Crossbowman.js';
import Archer from '../Archer.js';
import LongBow from '../../weapons/LongBow.js';
import Knife from '../../weapons/Knife.js';
import Arm from '../../weapons/Arm.js';

describe('Crossbowman', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('наследуется от Archer и имеет верные характеристики', () => {
    const crossbowman = new Crossbowman(8, 'Увар');

    expect(crossbowman).toBeInstanceOf(Archer);
    expect(crossbowman.life).toBe(85);
    expect(crossbowman.magic).toBe(35);
    expect(crossbowman.speed).toBe(1);
    expect(crossbowman.attack).toBe(8);
    expect(crossbowman.agility).toBe(20);
    expect(crossbowman.luck).toBe(15);
    expect(crossbowman.description).toBe('Арбалетчик');
    expect(crossbowman.weapon).toBeInstanceOf(LongBow);
  });

  test('рассчитывает урон с учётом дальности LongBow', () => {
    const crossbowman = new Crossbowman(0, 'Увар');
    jest.spyOn(crossbowman, 'getLuck').mockReturnValue(0.5);

    expect(crossbowman.getDamage(4)).toBeCloseTo(11.5, 5);
    expect(crossbowman.getDamage(5)).toBe(0);
  });

  test('меняет оружие по цепочке LongBow -> Knife -> Arm', () => {
    const crossbowman = new Crossbowman(0, 'Увар');

    crossbowman.weapon.takeDamage(1000);
    crossbowman.checkWeapon();
    expect(crossbowman.weapon).toBeInstanceOf(Knife);

    crossbowman.weapon.takeDamage(1000);
    crossbowman.checkWeapon();
    expect(crossbowman.weapon).toBeInstanceOf(Arm);
  });
});
