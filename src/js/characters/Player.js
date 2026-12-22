import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';

export default class Player {
  constructor(position, name) {
    this.position = position;
    this.name = name;
    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';
    this.weapon = new Arm();
  }

  getLuck() {
    return (Math.random() * 100 + this.luck) / 100;
  }

  getDamage(distance, luck = this.getLuck()) {
    if (distance > this.weapon.range) {
      return 0;
    }

    return ((this.attack + this.weapon.getDamage()) * luck) / Math.max(1, distance);
  }

  takeDamage(damage) {
    this.life = Math.max(0, this.life - damage);
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    this.position -= Math.min(Math.abs(distance), this.speed);
  }

  moveRight(distance) {
    this.position += Math.min(Math.abs(distance), this.speed);
  }

  move(distance) {
    if (distance < 0) {
      this.moveLeft(-distance);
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

  checkWeapon() {
    if (this.weapon.isBroken()) {
      this.weapon = this.weapon instanceof Knife ? new Arm() : new Knife();
    }
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      const weaponName = this.weapon.name;
      this.weapon.takeDamage(damage);
      this.checkWeapon();
      return `блок (${weaponName})`;
    }

    if (this.dodged()) {
      return 'уклонение';
    }

    const { life } = this;
    const { magic } = this;
    this.takeDamage(damage);
    const loss = (life - this.life).toFixed(1);
    const mana = (magic - this.magic).toFixed(1);
    return `−${loss} здоровья${magic > this.magic ? `, −${mana} маны` : ''}`;
  }

  tryAttack(enemy) {
    const distance = Math.abs(this.position - enemy.position);
    if (distance > this.weapon.range) {
      return 'цель вне досягаемости';
    }

    this.weapon.takeDamage(10 * this.getLuck());
    const damage = this.getDamage(Math.max(1, distance));
    this.checkWeapon();

    if (distance === 0) {
      enemy.moveRight(1);
      return `двойной удар, ${enemy.takeAttack(damage * 2)}`;
    }

    return enemy.takeAttack(damage);
  }

  chooseEnemy(players) {
    return players.reduce((target, player) => {
      if (player === this || player.isDead()) {
        return target;
      }

      return !target || player.life < target.life ? player : target;
    }, null);
  }

  moveToEnemy(enemy) {
    this.move(enemy.position - this.position);
  }

  turn(players) {
    const enemy = this.chooseEnemy(players);
    if (!enemy || this.isDead()) {
      return '';
    }

    this.moveToEnemy(enemy);
    const result = this.tryAttack(enemy);
    const status = enemy.isDead() ? 'выбывает' : `осталось ${enemy.life.toFixed(1)} здоровья`;
    return `${this.name} → ${enemy.name} · ${result} · ${status}`;
  }
}
