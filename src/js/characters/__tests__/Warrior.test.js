import Warrior from '../Warrior.js';
import Player from '../Player.js';
import Sword from '../../weapons/Sword.js';
import Knife from '../../weapons/Knife.js';
import Arm from '../../weapons/Arm.js';

describe('Warrior', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('наследуется от Player и имеет верные характеристики', () => {
    const warrior = new Warrior(10, 'Алёша Попович');

    expect(warrior).toBeInstanceOf(Player);
    expect(warrior.life).toBe(120);
    expect(warrior.initLife).toBe(120);
    expect(warrior.magic).toBe(20);
    expect(warrior.speed).toBe(2);
    expect(warrior.attack).toBe(10);
    expect(warrior.agility).toBe(5);
    expect(warrior.luck).toBe(10);
    expect(warrior.description).toBe('Воин');
    expect(warrior.weapon).toBeInstanceOf(Sword);
  });

  test('принимает урон в ману при HP < 50%, luck > 0.8 и magic > 0', () => {
    const warrior = new Warrior(10, 'Алёша Попович');
    jest.spyOn(warrior, 'getLuck')
      .mockReturnValueOnce(0.9)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.9);

    warrior.takeDamage(50);
    expect(warrior.life).toBe(70);
    expect(warrior.magic).toBe(20);

    warrior.takeDamage(20);
    expect(warrior.life).toBe(50);
    expect(warrior.magic).toBe(20);

    warrior.takeDamage(5);
    expect(warrior.life).toBe(50);
    expect(warrior.magic).toBe(15);

    warrior.takeDamage(7);
    expect(warrior.life).toBe(43);
    expect(warrior.magic).toBe(15);

    warrior.takeDamage(20);
    expect(warrior.life).toBe(43);
    expect(warrior.magic).toBe(0);

    warrior.takeDamage(10);
    expect(warrior.life).toBe(33);
    expect(warrior.magic).toBe(0);
  });

  test('меняет оружие по цепочке Sword -> Knife -> Arm', () => {
    const warrior = new Warrior(0, 'Алёша Попович');

    warrior.weapon.takeDamage(1000);
    warrior.checkWeapon();
    expect(warrior.weapon).toBeInstanceOf(Knife);

    warrior.weapon.takeDamage(1000);
    warrior.checkWeapon();
    expect(warrior.weapon).toBeInstanceOf(Arm);
  });
});
