// 1. Product
class Meal {
    String mainCourse;
    String side;
    String drink;

    @Override
    public String toString() {
        return "Meal: " + mainCourse + ", " + side + ", " + drink;
    }
}

// 2. Builder Interface
interface MealBuilder {
    void setMainCourse();
    void setSide();
    void setDrink();
    Meal build();
}

// 3. Concrete Builders
class BurgerMealBuilder implements MealBuilder {
    private Meal meal = new Meal();

    public void setMainCourse() { meal.mainCourse = "Burger"; }
    public void setSide() { meal.side = "Fries"; }
    public void setDrink() { meal.drink = "Cola"; }

    public Meal build() { return meal; }
}

class PizzaMealBuilder implements MealBuilder {
    private Meal meal = new Meal();

    public void setMainCourse() { meal.mainCourse = "Pizza"; }
    public void setSide() { meal.side = "Salad"; }
    public void setDrink() { meal.drink = "Water"; }

    public Meal build() { return meal; }
}

// 4. Director
class MealDirector {
    private MealBuilder builder;

    public MealDirector(MealBuilder builder) {
        this.builder = builder;
    }

    public Meal constructMeal() {
        builder.setMainCourse();
        builder.setSide();
        builder.setDrink();
        return builder.build();
    }
}

// 5. Client
public class BuilderExample {
    public static void main(String[] args) {
        MealBuilder burgerBuilder = new BurgerMealBuilder();
        MealDirector director1 = new MealDirector(burgerBuilder);
        Meal burgerMeal = director1.constructMeal();
        System.out.println(burgerMeal);

        MealBuilder pizzaBuilder = new PizzaMealBuilder();
        MealDirector director2 = new MealDirector(pizzaBuilder);
        Meal pizzaMeal = director2.constructMeal();
        System.out.println(pizzaMeal);
    }
}