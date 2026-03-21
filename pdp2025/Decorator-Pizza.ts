abstract class Pizza {
  abstract getDescription(): string;
  abstract getCost(): number;
}

class BasicPizza extends Pizza {
  getDescription(): string {
    return 'Basic Pizza';
  }

  getCost(): number {
    return 5; // base cost
  }
}

// Abstract Decorator
abstract class PizzaDecorator extends Pizza {
  protected pizza: Pizza;

  constructor(pizza: Pizza) {
    super();
    this.pizza = pizza;
  }

  abstract getDescription(): string;
  abstract getCost(): number;
}

// Concrete Decorators
class CheeseTopping extends PizzaDecorator {
  getDescription(): string {
    return this.pizza.getDescription() + ', Cheese';
  }

  getCost(): number {
    return this.pizza.getCost() + 2;
  }
}

class PepperoniTopping extends PizzaDecorator {
  getDescription(): string {
    return this.pizza.getDescription() + ', Pepperoni';
  }

  getCost(): number {
    return this.pizza.getCost() + 3;
  }
}

const myPizza = new BasicPizza();
const cheesePizza = new CheeseTopping(myPizza);
const fullyLoadedPizza = new PepperoniTopping(cheesePizza);

console.log(fullyLoadedPizza.getDescription()); // Basic Pizza, Cheese, Pepperoni
console.log(fullyLoadedPizza.getCost()); // 10
