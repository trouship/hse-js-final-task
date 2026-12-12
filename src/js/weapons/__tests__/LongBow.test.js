import LongBow from '../LongBow.js';
import Bow from '../Bow.js';

describe('LongBow', () => {
  test('наследуется от Bow и переопределяет нужные характеристики', () => {
    const longBow = new LongBow();

    expect(longBow).toBeInstanceOf(Bow);
    expect(longBow.name).toBe('Длинный лук');
    expect(longBow.attack).toBe(15);
    expect(longBow.durability).toBe(200);
    expect(longBow.initDurability).toBe(200);
    expect(longBow.range).toBe(4);
  });
});
