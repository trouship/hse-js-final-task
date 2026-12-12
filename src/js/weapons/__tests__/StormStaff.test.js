import StormStaff from '../StormStaff.js';
import Staff from '../Staff.js';

describe('StormStaff', () => {
  test('наследуется от Staff и переопределяет нужные характеристики', () => {
    const stormStaff = new StormStaff();

    expect(stormStaff).toBeInstanceOf(Staff);
    expect(stormStaff.name).toBe('Посох Бури');
    expect(stormStaff.attack).toBe(10);
    expect(stormStaff.durability).toBe(300);
    expect(stormStaff.initDurability).toBe(300);
    expect(stormStaff.range).toBe(3);
  });
});
