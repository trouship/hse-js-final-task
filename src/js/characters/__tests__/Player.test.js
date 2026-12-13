import Player from '../Player.js';
import Arm from '../../weapons/Arm.js';
import Knife from '../../weapons/Knife.js';
import Sword from '../../weapons/Sword.js';

describe('Player', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('создаётся с базовыми характеристиками и оружием Arm', () => {
    const player = new Player(10, 'Хоббит');

    expect(player.position).toBe(10);
    expect(player.name).toBe('Хоббит');
    expect(player.life).toBe(100);
    expect(player.magic).toBe(20);
    expect(player.speed).toBe(1);
    expect(player.attack).toBe(10);
    expect(player.agility).toBe(5);
    expect(player.luck).toBe(10);
    expect(player.description).toBe('Игрок');
    expect(player.weapon).toBeInstanceOf(Arm);
  });

  test('getLuck возвращает коэффициент на основе Math.random и luck', () => {
    const player = new Player(0, 'Бэтмен');
    jest.spyOn(Math, 'random').mockReturnValue(0.5);

    expect(player.getLuck()).toBeCloseTo(0.6, 5);
  });

  test('getDamage рассчитывает урон и возвращает 0 при некорректной дистанции', () => {
    const player = new Player(10, 'Человек-паук');
    jest.spyOn(player, 'getLuck').mockReturnValue(0.5);

    expect(player.getDamage(1)).toBeCloseTo(5.5, 5);
    expect(player.getDamage(2)).toBe(0);
    expect(player.getDamage(0)).toBe(0);
    expect(player.getDamage(-1)).toBe(0);
  });

  test('takeDamage уменьшает здоровье до 0, а isDead отслеживает гибель', () => {
    const player = new Player(10, 'Хоббит');

    player.takeDamage(10);
    expect(player.life).toBe(90);
    expect(player.isDead()).toBe(false);

    player.takeDamage(80);
    expect(player.life).toBe(10);
    expect(player.isDead()).toBe(false);

    player.takeDamage(90);
    expect(player.life).toBe(0);
    expect(player.isDead()).toBe(true);
  });

  test('takeMagicDamage уменьшает ману и не опускает её ниже 0', () => {
    const player = new Player(0, 'Игрок');

    player.takeMagicDamage(5);
    expect(player.magic).toBe(15);

    player.takeMagicDamage(50);
    expect(player.magic).toBe(0);
  });

  test('moveLeft, moveRight и move ограничивают шаг значением speed', () => {
    const player = new Player(6, 'Игрок');
    player.speed = 2;

    player.moveLeft(5);
    expect(player.position).toBe(4);

    player.moveRight(2);
    expect(player.position).toBe(6);

    player.moveRight(1);
    expect(player.position).toBe(7);

    player.move(0);
    expect(player.position).toBe(7);

    player.move(-10);
    expect(player.position).toBe(5);

    player.move(10);
    expect(player.position).toBe(7);
  });

  test('isAttackBlocked и dodged работают по формулам удачи и ловкости', () => {
    const player = new Player(0, 'Игрок');
    jest.spyOn(player, 'getLuck')
      .mockReturnValueOnce(0.9)
      .mockReturnValueOnce(0.95)
      .mockReturnValueOnce(0.92)
      .mockReturnValueOnce(0.95);

    expect(player.isAttackBlocked()).toBe(false);
    expect(player.isAttackBlocked()).toBe(true);
    expect(player.dodged()).toBe(false);
    expect(player.dodged()).toBe(true);
  });

  test('takeAttack обрабатывает блок, уклонение, урон и гибель', () => {
    const defender = new Player(0, 'Защитник');
    defender.weapon = new Sword();

    jest.spyOn(defender, 'isAttackBlocked').mockReturnValueOnce(true);
    defender.takeAttack(20);
    expect(defender.life).toBe(100);
    expect(defender.weapon.durability).toBe(480);

    jest.spyOn(defender, 'isAttackBlocked').mockReturnValueOnce(false);
    jest.spyOn(defender, 'dodged').mockReturnValueOnce(true);
    defender.takeAttack(20);
    expect(defender.life).toBe(100);

    jest.spyOn(defender, 'isAttackBlocked').mockReturnValueOnce(false);
    jest.spyOn(defender, 'dodged').mockReturnValueOnce(false);
    defender.takeAttack(40);
    expect(defender.life).toBe(60);

    jest.spyOn(defender, 'isAttackBlocked').mockReturnValueOnce(false);
    jest.spyOn(defender, 'dodged').mockReturnValueOnce(false);
    defender.takeAttack(100);
    expect(defender.life).toBe(0);
    expect(defender.isDead()).toBe(true);
  });

  test('checkWeapon меняет сломанное оружие по цепочке до Arm', () => {
    const player = new Player(0, 'Игрок');
    player.weapon = new Knife();

    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Knife);

    player.weapon.takeDamage(1000);
    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Arm);

    jest.spyOn(player.weapon, 'isBroken').mockReturnValueOnce(true);
    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Arm);
  });

  test('tryAttack проверяет дальность, наносит урон и удваивает его вплотную', () => {
    const attacker = new Player(0, 'Атакующий');
    attacker.weapon = new Sword();
    const enemy = new Player(2, 'Противник');

    jest.spyOn(enemy, 'isAttackBlocked').mockReturnValue(false);
    jest.spyOn(enemy, 'dodged').mockReturnValue(false);
    jest.spyOn(attacker, 'getLuck')
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.5434)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.4017);

    attacker.tryAttack(enemy);
    expect(enemy.life).toBe(100);
    expect(enemy.position).toBe(2);

    attacker.moveRight(1);
    attacker.tryAttack(enemy);
    expect(enemy.life).toBeCloseTo(80.98, 2);
    expect(enemy.position).toBe(2);

    attacker.moveRight(1);
    attacker.tryAttack(enemy);
    expect(enemy.life).toBeCloseTo(52.86, 2);
    expect(enemy.position).toBe(3);
  });

  test('chooseEnemy выбирает живого соперника с минимальным здоровьем', () => {
    const hero = new Player(0, 'Герой');
    const strong = new Player(1, 'Сильный');
    const weak = new Player(2, 'Слабый');
    const medium = new Player(3, 'Средний');
    const dead = new Player(4, 'Выбывший');

    strong.takeDamage(10);
    weak.takeDamage(60);
    medium.takeDamage(40);
    dead.takeDamage(100);

    expect(hero.chooseEnemy([hero, strong, weak, medium, dead])).toBe(weak);
    expect(hero.chooseEnemy([hero, dead])).toBeNull();
  });

  test('moveToEnemy двигается к врагу и стоит на месте при совпадении позиций', () => {
    const hero = new Player(5, 'Герой');
    const samePosEnemy = new Player(5, 'Рядом');
    const rightEnemy = new Player(10, 'Справа');
    const leftEnemy = new Player(0, 'Слева');

    hero.moveToEnemy(samePosEnemy);
    expect(hero.position).toBe(5);

    hero.moveToEnemy(rightEnemy);
    expect(hero.position).toBe(6);

    hero.moveToEnemy(leftEnemy);
    expect(hero.position).toBe(5);
  });

  test('turn пропускает ход мёртвого игрока и завершается без врагов', () => {
    const hero = new Player(0, 'Герой');
    const enemy = new Player(1, 'Враг');

    const moveSpy = jest.spyOn(hero, 'moveToEnemy');
    const attackSpy = jest.spyOn(hero, 'tryAttack');

    hero.turn([hero]);
    expect(moveSpy).not.toHaveBeenCalled();
    expect(attackSpy).not.toHaveBeenCalled();

    hero.turn([hero, enemy]);
    expect(moveSpy).toHaveBeenCalledWith(enemy);
    expect(attackSpy).toHaveBeenCalledWith(enemy);

    hero.takeDamage(100);
    const chooseSpy = jest.spyOn(hero, 'chooseEnemy');
    hero.turn([hero, enemy]);
    expect(chooseSpy).not.toHaveBeenCalled();
  });
});
