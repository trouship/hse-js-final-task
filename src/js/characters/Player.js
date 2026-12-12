import Arm from '../weapons/Arm.js';
import Knife from '../weapons/Knife.js';

export default class Player {
  static WEAPON_CHAIN = [Knife, Arm];

  constructor(position, name) {
    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';
    this.weapon = new Arm();

    this.position = position;
    this.name = name;
  }

  getLuck() {
    const randomNumber = Math.random() * 100;
    return (randomNumber + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance > this.weapon.range || distance <= 0) {
      return 0;
    }

    return ((this.attack + this.weapon.getDamage()) * this.getLuck()) / distance;
  }

  takeDamage(damage) {
    let newLife = this.life - damage;

    if (newLife < 0) {
      newLife = 0;
    }

    this.life = newLife;
  }

  isDead() {
    return this.life === 0;
  }

  getDistanceOrSpeed(distance) {
    return Math.min(Math.abs(distance), this.speed);
  }

  moveLeft(distance) {
    const moveDistance = this.getDistanceOrSpeed(distance);
    this.position -= moveDistance;
  }

  moveRight(distance) {
    const moveDistance = this.getDistanceOrSpeed(distance);
    this.position += moveDistance;
  }

  move(distance) {
    if (distance === 0) {
      return;
    }

    if (distance < 0) {
      this.moveLeft(distance);
    } else {
      this.moveRight(distance);
    }
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      console.log(`${this.name} блокирует атаку!`);
      this.weapon.takeDamage(damage);
    } else if (!this.dodged()) {
      this.takeDamage(damage);
      console.log(`${this.name} получает ${damage.toFixed(2)} урона!`);
    } else {
      console.log(`${this.name} уклоняется от удара!`);
    }

    this.checkWeapon();

    if (this.isDead()) {
      console.log(`${this.name} погибает`);
    }
  }

  checkWeapon() {
    if (!this.weapon.isBroken()) {
      return;
    }

    const chain = this.constructor.WEAPON_CHAIN;
    const idx = chain.indexOf(this.weapon.constructor);
    console.log(`${this.weapon.name} сломалось`);
    const NextWeapon = chain[idx + 1] || Arm;
    this.weapon = new NextWeapon();
    console.log(`${this.name} достает ${this.weapon.name}`);
  }

  tryAttack(enemy) {
    let distance = Math.abs(this.position - enemy.position);
    if (distance === 0) {
      distance += 1;
    }

    if (this.weapon.range < distance) {
      console.log(`Оружие ${this.name} не достает до ${enemy.name}! Между ними ${distance} шага/ов.`);
      return;
    }

    const wear = 10 * this.getLuck();
    this.weapon.takeDamage(wear);

    let curDamage = this.getDamage(distance);
    if (this.position === enemy.position) {
      console.log(`${this.name} и ${enemy.name} на одной позиции, урон увеличен вдвое!`);
      enemy.moveRight(1);
      console.log(`${enemy.name} отлетает на позицию ${enemy.position}!`);
      curDamage *= 2;
    }

    console.log(`${this.name} атакует ${enemy.name} с силой ${curDamage.toFixed(2)}!`);
    console.log(`${this.name}: ${this.weapon.name} изнашивается на ${wear.toFixed(2)} (осталось ${this.weapon.durability.toFixed(0)})`);

    enemy.takeAttack(curDamage);
    this.checkWeapon();
  }

  takeMagicDamage(damage) {
    let newMagic = this.magic - damage;

    if (newMagic < 0) {
      newMagic = 0;
    }

    this.magic = newMagic;
  }

  chooseEnemy(players) {
    return players.reduce((enemy, player) => {
      if (player === this || player.isDead()) {
        return enemy;
      }
      if (enemy === null) {
        return player;
      }
      return player.life < enemy.life ? player : enemy;
    }, null);
  }

  moveToEnemy(enemy) {
    const distance = Math.abs(this.position - enemy.position);

    if (distance === 0) {
      return;
    }

    const direction = Math.sign(enemy.position - this.position);
    this.move(distance * direction);
    console.log(`${this.name} смещается на позицию ${this.position}`);
  }

  turn(players) {
    if (this.isDead()) {
      return;
    }
    console.log(`Ходит ${this.name} (${this.description}, POS: ${this.position}, LIFE: ${this.life.toFixed(2)})`);

    const enemy = this.chooseEnemy(players);
    if (enemy === null) {
      return;
    }
    console.log(`Он выбирает противника - ${enemy.name} (${enemy.description}, POS: ${enemy.position}, LIFE: ${enemy.life.toFixed(2)})`);

    this.moveToEnemy(enemy);
    this.tryAttack(enemy);
  }
}
