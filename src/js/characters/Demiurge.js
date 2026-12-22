import Mage from './Mage';
import StormStaff from '../weapons/StormStaff';

export default class Demiurge extends Mage {
  constructor(position, name) {
    super(position, name);
    this.life = 80;
    this.magic = 120;
    this.maxMagic = 120;
    this.attack = 6;
    this.luck = 12;
    this.description = 'Демиург';
    this.weapon = new StormStaff();
  }

  getDamage(distance) {
    const luck = this.getLuck();
    const damage = super.getDamage(distance, luck);
    return this.magic > 0 && luck > 0.6 ? damage * 1.5 : damage;
  }
}
