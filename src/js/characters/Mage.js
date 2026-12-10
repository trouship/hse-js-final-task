import Player from './Player.js';
import Staff from '../weapons/Staff.js';
import Knife from '../weapons/Knife.js';
import Arm from '../weapons/Arm.js';

export default class Mage extends Player {
  static WEAPON_CHAIN = [Staff, Knife, Arm];

  constructor(position, name) {
    super(position, name);
    this.life = 70;
    this.magic = 100;
    this.initMagic = this.magic;
    this.attack = 5;
    this.agility = 8;
    this.description = 'Маг';
    this.weapon = new Staff();
  }

  takeDamage(damage) {
    if (this.magic / this.initMagic > 0.5) {
      super.takeDamage(damage / 2);
      this.takeMagicDamage(12);
    } else {
      super.takeDamage(damage);
    }
  }
}
