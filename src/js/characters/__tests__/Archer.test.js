import Archer from '../Archer.js';
import Player from '../Player.js';
import Bow from '../../weapons/Bow.js';
import Knife from '../../weapons/Knife.js';
import Arm from '../../weapons/Arm.js';

describe('Archer', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('наследуется от Player и имеет верные характеристики', () => {
    const archer = new Archer(2, 'Леголас');

    expect(archer).toBeInstanceOf(Player);
    expect(archer.life).toBe(80);
    expect(archer.magic).toBe(35);
    expect(archer.speed).toBe(1);
    expect(archer.attack).toBe(5);
    expect(archer.agility).toBe(10);
    expect(archer.luck).toBe(10);
    expect(archer.description).toBe('Лучник');
    expect(archer.weapon).toBeInstanceOf(Bow);
  });

  test('getDamage рассчитывает урон по формуле лучника и проверяет дальность', () => {
    const archer = new Archer(0, 'Леголас');
    jest.spyOn(archer, 'getLuck').mockReturnValue(0.5);

    expect(archer.getDamage(3)).toBeCloseTo(7.5, 5);
    expect(archer.getDamage(1)).toBeCloseTo(2.5, 5);
    expect(archer.getDamage(4)).toBe(0);
    expect(archer.getDamage(0)).toBe(0);
    expect(archer.getDamage(-2)).toBe(0);
  });

  test('moveToEnemy держит оптимальную дистанцию равную range оружия', () => {
    const archer = new Archer(5, 'Леголас');

    archer.moveToEnemy(new Player(8, 'На оптимальной дистанции'));
    expect(archer.position).toBe(5);

    archer.moveToEnemy(new Player(10, 'Далеко справа'));
    expect(archer.position).toBe(6);

    archer.moveToEnemy(new Player(7, 'Слишком близко справа'));
    expect(archer.position).toBe(5);

    archer.moveToEnemy(new Player(5, 'На одной позиции'));
    expect(archer.position).toBe(4);
  });

  test('меняет оружие по цепочке Bow -> Knife -> Arm', () => {
    const archer = new Archer(0, 'Леголас');

    archer.weapon.takeDamage(1000);
    archer.checkWeapon();
    expect(archer.weapon).toBeInstanceOf(Knife);

    archer.weapon.takeDamage(1000);
    archer.checkWeapon();
    expect(archer.weapon).toBeInstanceOf(Arm);
  });
});
