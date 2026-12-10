export default class Weapon {
  constructor(name, attack, durability, range) {
    this.name = name;
    this.attack = attack;
    this.initDurability = durability;
    this.durability = durability;
    this.range = range;
  }

  takeDamage(damage) {
    if (this.durability === Infinity) {
      return;
    }

    let newDurability = this.durability - damage;
    if (newDurability < 0) {
      newDurability = 0;
    }

    this.durability = newDurability;
  }

  getDamage() {
    if (this.durability <= 0) {
      return 0;
    }
    if (this.durability === Infinity) {
      return this.attack;
    }

    return this.durability / this.initDurability < 0.3
      ? this.attack / 2
      : this.attack;
  }

  isBroken() {
    return this.durability === 0;
  }
}
