import Player from './Player.js';
import Bow from '../weapons/Bow.js';
import Knife from '../weapons/Knife.js';
import Arm from '../weapons/Arm.js';

export default class Archer extends Player {
  static WEAPON_CHAIN = [Bow, Knife, Arm];

  constructor(position, name) {
    super(position, name);
    this.life = 80;
    this.magic = 35;
    this.attack = 5;
    this.agility = 10;
    this.description = 'Лучник';
    this.weapon = new Bow();
  }

  getDamage(distance) {
    if (distance > this.weapon.range || distance <= 0) {
      return 0;
    }

    return ((this.attack + this.weapon.getDamage()) * this.getLuck() * distance)
      / this.weapon.range;
  }

  moveToEnemy(enemy) {
    const distance = Math.abs(this.position - enemy.position);

    if (distance === this.weapon.range) {
      return;
    }

    const step = distance - this.weapon.range;
    let direction = Math.sign(enemy.position - this.position);
    if (direction === 0) {
      direction = 1;
    }
    this.move(step * direction);
    console.log(`${this.name} смещается на позицию ${this.position}`);
  }
}
