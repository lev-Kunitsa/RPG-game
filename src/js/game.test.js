import play, { createPlayers } from './game';
import Player from './characters/Player';
import Warrior from './characters/Warrior';
import Archer from './characters/Archer';
import Mage from './characters/Mage';
import Dwarf from './characters/Dwarf';
import Demiurge from './characters/Demiurge';
import Knife from './weapons/Knife';
import Arm from './weapons/Arm';

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0.4);
});

afterEach(() => jest.restoreAllMocks());

test('базовые характеристики, движение и дальность', () => {
  const player = new Player(5, 'Иван');
  expect(player.getLuck()).toBe(0.5);
  expect(player.getDamage(1)).toBe(5.5);
  expect(player.getDamage(2)).toBe(0);
  player.move(-4);
  expect(player.position).toBe(4);
  player.move(1);
  expect(player.position).toBe(5);
  player.takeDamage(101);
  expect(player.life).toBe(0);
  expect(player.isDead()).toBe(true);
});

test('выбор живой цели с минимальным здоровьем', () => {
  const player = new Warrior(5, 'Воин');
  const enemy = new Archer(0, 'Лучник');
  const mage = new Mage(1, 'Маг');
  expect(player.chooseEnemy([player, enemy, mage])).toBe(mage);
  mage.takeDamage(200);
  expect(player.chooseEnemy([mage, enemy, player])).toBe(enemy);
  player.turn([player, enemy]);
  expect(player.position).toBe(3);
  expect(player.weapon.durability).toBe(500);
  expect(enemy.life).toBe(80);
  expect(player.turn([player])).toBe('');
});

test('блок предшествует уклонению, оружие меняется дважды', () => {
  const player = new Warrior(0, 'Воин');
  player.getLuck = () => 1;
  player.takeAttack(500);
  expect(player.weapon).toBeInstanceOf(Knife);
  player.takeAttack(300);
  expect(player.weapon).toBeInstanceOf(Arm);
  expect(player.life).toBe(120);
  player.getLuck = () => 0.9;
  player.takeAttack(10);
  expect(player.life).toBe(120);
});

test('двойной удар, отскок и износ при атаке', () => {
  const player = new Warrior(3, 'Воин');
  const enemy = new Player(3, 'Соперник');
  player.tryAttack(enemy);
  expect(enemy.position).toBe(4);
  expect(enemy.life).toBe(65);
  expect(player.weapon.durability).toBe(495);
  player.weapon.durability = 1;
  player.tryAttack(enemy);
  expect(player.weapon).toBeInstanceOf(Knife);
});

test('воин использует ману только ниже половины здоровья', () => {
  const warrior = new Warrior(0, 'Воин');
  warrior.getLuck = () => 0.9;
  warrior.takeDamage(60);
  warrior.takeDamage(1);
  expect(warrior.life).toBe(59);
  warrior.takeDamage(20);
  expect(warrior.magic).toBe(0);
  expect(warrior.life).toBe(59);
  warrior.takeDamage(5);
  expect(warrior.life).toBe(54);
});

test('лучник и арбалетчик наносят больше урона на предельной дистанции', () => {
  const archer = new Archer(0, 'Лучник');
  expect(archer.getDamage(1)).toBe(2.5);
  expect(archer.getDamage(3)).toBe(7.5);
  expect(archer.getDamage(4)).toBe(0);
  const crossbowman = createPlayers()[4];
  expect(crossbowman.getDamage(4)).toBeCloseTo(23 * 0.55);
});

test('маг расходует ману, пока её больше половины', () => {
  const mage = new Mage(0, 'Маг');
  mage.takeAttack(20);
  expect(mage.life).toBe(60);
  expect(mage.magic).toBe(88);
  mage.magic = 50;
  mage.takeDamage(20);
  expect(mage.life).toBe(40);
  expect(mage.magic).toBe(50);
});

test('гном снижает каждый шестой удар', () => {
  const dwarf = new Dwarf(0, 'Гном');
  for (let i = 0; i < 12; i += 1) {
    dwarf.takeDamage(2);
  }
  expect(dwarf.life).toBe(108);
});

test('демиург усиливает удар при достаточной удаче и наличии маны', () => {
  const mage = new Demiurge(0, 'Демиург');
  mage.getLuck = () => 0.7;
  expect(mage.getDamage(1)).toBeCloseTo(16.8);
  mage.magic = 0;
  expect(mage.getDamage(1)).toBeCloseTo(11.2);
});

test('бой завершается с единственным выжившим, журнал содержит ходы', () => {
  const players = createPlayers();
  const report = jest.fn();
  const winner = play(players, report);
  expect(players.filter((player) => !player.isDead())).toEqual([winner]);
  expect(report).toHaveBeenCalledWith(expect.stringContaining('→'), 1);
  expect(play([winner])).toBe(winner);
  expect(play([])).toBeNull();
});
