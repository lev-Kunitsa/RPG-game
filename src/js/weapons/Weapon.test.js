import Weapon from './Weapon';
import Arm from './Arm';
import Bow from './Bow';
import Sword from './Sword';
import Knife from './Knife';
import Staff from './Staff';
import LongBow from './LongBow';
import Axe from './Axe';
import StormStaff from './StormStaff';

const weaponTypes = [
  [Arm, 'Рука', 1, Infinity, 1, Weapon],
  [Bow, 'Лук', 10, 200, 3, Weapon],
  [Sword, 'Меч', 25, 500, 1, Weapon],
  [Knife, 'Нож', 5, 300, 1, Weapon],
  [Staff, 'Посох', 8, 300, 2, Weapon],
  [LongBow, 'Длинный лук', 15, 200, 4, Bow],
  [Axe, 'Секира', 27, 800, 1, Sword],
  [StormStaff, 'Посох Бури', 10, 300, 3, Staff],
];

test('создание базового оружия', () => {
  const weapon = new Weapon('Старый меч', 20, 10, 1);
  expect(weapon).toEqual({
    name: 'Старый меч',
    attack: 20,
    durability: 10,
    initDurability: 10,
    range: 1,
  });
});

test.each(weaponTypes)('характеристики и наследование %p', (WeaponType, name, attack, durability, range, Parent) => {
  const weapon = new WeaponType();
  expect(weapon).toBeInstanceOf(Parent);
  expect(weapon).toBeInstanceOf(Weapon);
  expect(weapon).toMatchObject({
    name, attack, durability, initDurability: durability, range,
  });
  expect(weapon.getDamage()).toBe(attack);
  expect(weapon.isBroken()).toBe(false);
});

test.each(weaponTypes.filter(([WeaponType]) => WeaponType !== Arm))(
  'износ и разрушение %p',
  (WeaponType) => {
    const weapon = new WeaponType();
    const initial = weapon.durability;
    weapon.takeDamage(initial * 0.7);
    expect(weapon.durability).toBeCloseTo(initial * 0.3);
    expect(weapon.initDurability).toBe(initial);
    expect(weapon.getDamage()).toBe(weapon.attack);
    weapon.takeDamage(1);
    expect(weapon.getDamage()).toBe(weapon.attack / 2);
    weapon.takeDamage(initial);
    expect(weapon.durability).toBe(0);
    expect(weapon.getDamage()).toBe(0);
    expect(weapon.isBroken()).toBe(true);
    weapon.takeDamage(10);
    expect(weapon.durability).toBe(0);
  },
);

test('нулевое повреждение не меняет прочность', () => {
  const weapon = new Weapon('Меч', 20, 100, 1);
  weapon.takeDamage(0);
  expect(weapon.durability).toBe(100);
});

test('точное разрушение оружия', () => {
  const weapon = new Weapon('Меч', 20, 100, 1);
  weapon.takeDamage(100);
  expect(weapon.isBroken()).toBe(true);
  expect(weapon.getDamage()).toBe(0);
});

test('оружие с отрицательной прочностью не наносит урон', () => {
  const weapon = new Weapon('Меч', 20, -1, 1);
  expect(weapon.getDamage()).toBe(0);
});

test('руки не изнашиваются от конечного повреждения', () => {
  const arm = new Arm();
  arm.takeDamage(Number.MAX_VALUE);
  arm.takeDamage(1000);
  expect(arm.durability).toBe(Infinity);
  expect(arm.initDurability).toBe(Infinity);
  expect(arm.getDamage()).toBe(1);
  expect(arm.isBroken()).toBe(false);
});
