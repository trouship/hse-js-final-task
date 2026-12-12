import play from '../game.js';
import Warrior from '../characters/Warrior.js';
import Archer from '../characters/Archer.js';

describe('play', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('запускает игру с игроками по умолчанию и возвращает живого победителя', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);

    const winner = play();

    expect(winner).not.toBeNull();
    expect(winner.isDead()).toBe(false);
    expect(logSpy).toHaveBeenCalledWith(`Победитель: ${winner.name}`);
  });

  test('проводит поединок переданных игроков до одного выжившего', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const warrior = new Warrior(0, 'Алёша Попович');
    const archer = new Archer(1, 'Леголас');

    const winner = play([warrior, archer]);

    expect([warrior, archer]).toContain(winner);
    expect(winner.isDead()).toBe(false);
    const loser = winner === warrior ? archer : warrior;
    expect(loser.isDead()).toBe(true);
    expect(logSpy).toHaveBeenCalledWith(`Победитель: ${winner.name}`);
  });

  test('сразу возвращает единственного живого игрока без совершения ходов', () => {
    const warrior = new Warrior(0, 'Алёша Попович');
    const archer = new Archer(2, 'Леголас');
    archer.takeDamage(1000);
    const turnSpy = jest.spyOn(warrior, 'turn');

    const winner = play([warrior, archer]);

    expect(winner).toBe(warrior);
    expect(turnSpy).not.toHaveBeenCalled();
    expect(logSpy).toHaveBeenCalledWith('Победитель: Алёша Попович');
  });

  test('возвращает null, если передан пустой массив или все игроки мертвы', () => {
    expect(play([])).toBeNull();

    const warrior = new Warrior(0, 'Алёша Попович');
    warrior.takeDamage(1000);
    expect(play([warrior])).toBeNull();

    expect(logSpy).not.toHaveBeenCalled();
  });

  test('пропускает погибшего игрока и завершает раунд, когда остаётся один живой', () => {
    const first = new Warrior(0, 'Первый');
    const second = new Archer(2, 'Второй');
    const third = new Warrior(4, 'Третий');

    jest.spyOn(first, 'turn').mockImplementation(() => {
      second.takeDamage(1000);
      first.takeDamage(1000);
    });
    const secondTurnSpy = jest.spyOn(second, 'turn');
    const thirdTurnSpy = jest.spyOn(third, 'turn');

    const winner = play([first, second, third]);

    expect(secondTurnSpy).not.toHaveBeenCalled();
    expect(thirdTurnSpy).not.toHaveBeenCalled();
    expect(winner).toBe(third);
    expect(logSpy).toHaveBeenCalledWith('Победитель: Третий');
  });
});
