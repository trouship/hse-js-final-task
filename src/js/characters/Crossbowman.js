import Archer from './Archer.js';
import LongBow from '../weapons/LongBow.js';
import Knife from '../weapons/Knife.js';
import Arm from '../weapons/Arm.js';

export default class Crossbowman extends Archer {
  static WEAPON_CHAIN = [LongBow, Knife, Arm];

  constructor(position, name) {
    super(position, name);
    this.life = 85;
    this.attack = 8;
    this.agility = 20;
    this.luck = 15;
    this.description = 'Арбалетчик';
    this.weapon = new LongBow();
  }
}
