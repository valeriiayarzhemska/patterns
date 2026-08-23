// 1. Product
interface Shape {
    void draw();
}

// 2. Concrete Products
class Circle implements Shape {
    public void draw() {
        System.out.println("Drawing a Circle");
    }
}

class Square implements Shape {
    public void draw() {
        System.out.println("Drawing a Square");
    }
}

class Rectangle implements Shape {
    public void draw() {
        System.out.println("Drawing a Rectangle");
    }
}

enum ShapeType {
    CIRCLE,
    SQUARE,
    RECTANGLE
}

// 3. Factory
class ShapeFactory {
    public static Shape getShape(ShapeType type) {
        return switch (type) {
            case CIRCLE -> new Circle();
            case SQUARE -> new Square();
            case RECTANGLE -> new Rectangle();
        };
    }
}

// 4. Usage
public class FactoryExample {
    public static void main(String[] args) {
        Shape shape1 = ShapeFactory.getShape(ShapeType.CIRCLE);
        shape1.draw();

        Shape shape2 = ShapeFactory.getShape(ShapeType.SQUARE);
        shape2.draw();
    }
}