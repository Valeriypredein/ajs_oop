import Character from '../character.js';
import Bowman from '../bowman.js';
import Daemon from '../daemon.js';
import Magician from '../magician.js';
import Swordsman from '../swordsman.js';
import Undead from '../undead.js';
import Zombie from '../zombie.js';

describe('Character classes', () => {
    test('should create character with valid parameters', () => {
        const bowman = new Bowman('Legolas');
        expect(bowman.name).toBe('Legolas');
        expect(bowman.type).toBe('Bowman');
        expect(bowman.health).toBe(100);
        expect(bowman.level).toBe(1);
        expect(bowman.attack).toBe(25);
        expect(bowman.defence).toBe(25);
    });

    test('should throw error for invalid name', () => {
        expect(() => new Bowman('A')).toThrow('Длина имени должна быть от 2 до 10 символов');
        expect(() => new Bowman('VeryLongName')).toThrow('Длина имени должна быть от 2 до 10 символов');
        expect(() => new Bowman(123)).toThrow('Имя должно быть строкой');
    });

    test('should throw error for invalid type', () => {
        expect(() => new Character('Test', 'Invalid', 10, 10)).toThrow('Неизвестный тип персонажа');
    });

    test('should level up character correctly', () => {
        const swordsman = new Swordsman('Aragorn');
        swordsman.levelUp();
        expect(swordsman.level).toBe(2);
        expect(swordsman.attack).toBe(48); // 40 * 1.2 = 48
        expect(swordsman.defence).toBe(12); // 10 * 1.2 = 12
        expect(swordsman.health).toBe(100);
    });

    test('should not level up dead character', () => {
        const magician = new Magician('Gandalf');
        magician.health = 0;
        expect(() => magician.levelUp()).toThrow('Нельзя повысить уровень умершего персонажа');
    });

    test('should apply damage correctly', () => {
        const daemon = new Daemon('Demon');
        daemon.damage(20);
        expect(daemon.health).toBeCloseTo(88); // 20 * (1 - 0.4) = 12; 100 - 12 = 88
    });

    test('should not allow negative health', () => {
        const undead = new Undead('Zombie');
        undead.damage(200);
        expect(undead.health).toBe(0);
    });

    test('should not damage dead character', () => {
        const zombie = new Zombie('Walker');
        zombie.health = 0;
        zombie.damage(10);
        expect(zombie.health).toBe(0);
    });
});