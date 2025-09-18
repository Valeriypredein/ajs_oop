const types = [
    'Bowman', 'Swordsman', 'Magician', 'Undead', 'Zombie', 'Daemon',
];

export default class Character {
    constructor(name, type, attack, defence) {
        if (typeof name !== 'string') {
            throw new Error('Имя должно быть строкой');
        }
        if (name.length < 2 || name.length > 10) {
            throw new Error('Длина имени должна быть от 2 до 10 символов');
        }
        if (!types.includes(type)) {
            throw new Error('Неизвестный тип персонажа');
        }

        this.name = name;
        this.type = type;
        this.health = 100;
        this.level = 1;
        this.attack = attack;
        this.defence = defence;
    }

    levelUp() {
        if (this.health <= 0) {
            throw new Error('Нельзя повысить уровень умершего персонажа');
        }

        this.level += 1;
        this.attack = Math.round(this.attack * 1.2);
        this.defence = Math.round(this.defence * 1.2);
        this.health = 100;
    }

    damage(points) {
        if (this.health > 0) {
            this.health -= points * (1 - this.defence / 100);
            if (this.health < 0) {
                this.health = 0;
            }
        }
    }
}