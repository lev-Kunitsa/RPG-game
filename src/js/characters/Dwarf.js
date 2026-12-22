import Warrior from './Warrior';
import Axe from '../weapons/Axe';

export default class Dwarf extends Warrior {
  constructor(position, name) {
    super(position, name);
    this.life = 130;
    this.maxLife = 130;
    this.attack = 15;
    this.luck = 20;
    this.hits = 0;
    this.description = 'Гном';
    this.weapon = new Axe();
  }

  takeDamage(damage) {
    this.hits += 1;
    const reduced = this.hits % 6 === 0 && this.getLuck() > 0.5;
    super.takeDamage(reduced ? damage / 2 : damage);
  }
}
