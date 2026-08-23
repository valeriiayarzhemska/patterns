// NPC.ts (Prototype)
export abstract class NPC {
  constructor(
    protected name: string,
    protected health: number,
    protected attackPower: number,
  ) {}

  abstract clone(): NPC;

  describe(): string {
    return `${this.name} [HP: ${this.health}, ATK: ${this.attackPower}]`;
  }
}

// Zombie.ts (ConcretePrototype)
export class Zombie extends NPC {
  constructor(
    name: string = 'Zombie',
    health: number = 50,
    attackPower: number = 10,
  ) {
    super(name, health, attackPower);
  }

  clone(): Zombie {
    return new Zombie(this.name, this.health, this.attackPower);
  }
}

// Goblin.ts (ConcretePrototype)
export class Goblin extends NPC {
  constructor(
    name: string = 'Goblin',
    health: number = 30,
    attackPower: number = 15,
  ) {
    super(name, health, attackPower);
  }

  clone(): Goblin {
    return new Goblin(this.name, this.health, this.attackPower);
  }
}

// Prototype registry created once at game startup (expensive setup happens here only)
const zombiePrototype = new Zombie();
const goblinPrototype = new Goblin();

const spawnedNPCs: NPC[] = [
  zombiePrototype.clone(),
  zombiePrototype.clone(),
  goblinPrototype.clone(),
];

spawnedNPCs.forEach((npc) => console.log(npc.describe()));
