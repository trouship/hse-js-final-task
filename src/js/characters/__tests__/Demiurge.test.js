import Demiurge from '../Demiurge.js';
import Mage from '../Mage.js';
import StormStaff from '../../weapons/StormStaff.js';
import Knife from '../../weapons/Knife.js';
import Arm from '../../weapons/Arm.js';

describe('Demiurge', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('наследуется от Mage и имеет верные характеристики', () => {
    const demiurge = new Demiurge(10, 'Демиург');

    expect(demiurge).toBeInstanceOf(Mage);
    expect(demiurge.life).toBe(80);
    expect(demiurge.magic).toBe(120);
    expect(demiurge.initMagic).toBe(120);
    expect(demiurge.speed).toBe(1);
    expect(demiurge.attack).toBe(6);
    expect(demiurge.agility).toBe(8);
    expect(demiurge.luck).toBe(12);
    expect(demiurge.description).toBe('Демиург');
    expect(demiurge.weapon).toBeInstanceOf(StormStaff);
  });

  test('увеличивает урон в 1.5 раза при magic > 0 и getLuck() > 0.6', () => {
    const demiurge = new Demiurge(0, 'Демиург');
    jest.spyOn(demiurge, 'getLuck')
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.7);

    expect(demiurge.getDamage(2)).toBeCloseTo(6, 5);
  });

  test('не увеличивает урон при getLuck() <= 0.6 или нулевой мане', () => {
    const demiurge = new Demiurge(0, 'Демиург');
    jest.spyOn(demiurge, 'getLuck')
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.6)
      .mockReturnValueOnce(0.5);

    expect(demiurge.getDamage(2)).toBeCloseTo(4, 5);

    demiurge.takeMagicDamage(120);
    expect(demiurge.getDamage(2)).toBeCloseTo(4, 5);
    expect(demiurge.getDamage(4)).toBe(0);
  });

  test('меняет оружие по цепочке StormStaff -> Knife -> Arm', () => {
    const demiurge = new Demiurge(0, 'Демиург');

    demiurge.weapon.takeDamage(1000);
    demiurge.checkWeapon();
    expect(demiurge.weapon).toBeInstanceOf(Knife);

    demiurge.weapon.takeDamage(1000);
    demiurge.checkWeapon();
    expect(demiurge.weapon).toBeInstanceOf(Arm);
  });
});
