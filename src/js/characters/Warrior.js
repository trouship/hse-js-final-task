import Player from './Player.js';
import Sword from '../weapons/Sword.js';
import Knife from '../weapons/Knife.js';
import Arm from '../weapons/Arm.js';

export default class Warrior extends Player {
  static WEAPON_CHAIN = [Sword, Knife, Arm];

  constructor(position, name) {
    super(position, name);
    this.life = 120;
    this.initLife = this.life;
    this.speed = 2;
    this.attack = 10;
    this.description = 'Воин';
    this.weapon = new Sword();
  }

  takeDamage(damage) {
    const isMagicDamageTaken = (this.magic > 0)
      && (this.life / this.initLife < 0.5)
      && this.getLuck() > 0.8;

    if (isMagicDamageTaken) {
      console.log(`${this.name} принимает урон в ману!`);
      this.takeMagicDamage(damage);
    } else {
      super.takeDamage(damage);
    }
  }
}
