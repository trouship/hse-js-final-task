import Mage from '../Mage.js';
import Player from '../Player.js';
import Staff from '../../weapons/Staff.js';
import Knife from '../../weapons/Knife.js';
import Arm from '../../weapons/Arm.js';

describe('Mage', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('наследуется от Player и имеет верные характеристики', () => {
    const mage = new Mage(4, 'Гендальф');

    expect(mage).toBeInstanceOf(Player);
    expect(mage.life).toBe(70);
    expect(mage.magic).toBe(100);
    expect(mage.initMagic).toBe(100);
    expect(mage.speed).toBe(1);
    expect(mage.attack).toBe(5);
    expect(mage.agility).toBe(8);
    expect(mage.luck).toBe(10);
    expect(mage.description).toBe('Маг');
    expect(mage.weapon).toBeInstanceOf(Staff);
  });

  test('уменьшает урон вдвое и тратит 12 маны, пока маны больше 50%', () => {
    const mage = new Mage(10, 'Гендальф');

    mage.takeDamage(50);
    expect(mage.life).toBe(45);
    expect(mage.magic).toBe(88);

    mage.takeDamage(20);
    expect(mage.life).toBe(35);
    expect(mage.magic).toBe(76);

    mage.takeDamage(10);
    expect(mage.life).toBe(30);
    expect(mage.magic).toBe(64);

    mage.takeDamage(20);
    expect(mage.life).toBe(20);
    expect(mage.magic).toBe(52);

    mage.takeDamage(20);
    expect(mage.life).toBe(10);
    expect(mage.magic).toBe(40);

    mage.takeDamage(10);
    expect(mage.life).toBe(0);
    expect(mage.magic).toBe(40);
  });

  test('меняет оружие по цепочке Staff -> Knife -> Arm', () => {
    const mage = new Mage(0, 'Гендальф');

    mage.weapon.takeDamage(1000);
    mage.checkWeapon();
    expect(mage.weapon).toBeInstanceOf(Knife);

    mage.weapon.takeDamage(1000);
    mage.checkWeapon();
    expect(mage.weapon).toBeInstanceOf(Arm);
  });
});
