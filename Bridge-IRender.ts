// IRenderer.ts (Implementor)
export interface IRenderer {
  renderCircle(x: number, y: number, radius: number): void;
  renderRectangle(x: number, y: number, width: number, height: number): void;
}

// OpenGLRenderer.ts (ConcreteImplementor)
export class OpenGLRenderer implements IRenderer {
  renderCircle(x: number, y: number, radius: number) {
    console.log(`OpenGL: Drawing circle at (${x},${y}) with radius ${radius}`);
  }
  renderRectangle(x: number, y: number, width: number, height: number) {
    console.log(
      `OpenGL: Drawing rectangle at (${x},${y}) with size ${width}x${height}`
    );
  }
}

// DirectXRenderer.ts (ConcreteImplementor)
export class DirectXRenderer implements IRenderer {
  renderCircle(x: number, y: number, radius: number) {
    console.log(`DirectX: Drawing circle at (${x},${y}) with radius ${radius}`);
  }
  renderRectangle(x: number, y: number, width: number, height: number) {
    console.log(
      `DirectX: Drawing rectangle at (${x},${y}) with size ${width}x${height}`
    );
  }
}

// Shape.ts (Abstraction)
export abstract class Shape {
  protected renderer: IRenderer;

  constructor(renderer: IRenderer) {
    this.renderer = renderer;
  }

  abstract draw(): void;
}

// Circle.ts (RefinedAbstraction)
export class Circle extends Shape {
  private x: number;
  private y: number;
  private radius: number;

  constructor(renderer: IRenderer, x: number, y: number, radius: number) {
    super(renderer);
    this.x = x;
    this.y = y;
    this.radius = radius;
  }

  draw() {
    this.renderer.renderCircle(this.x, this.y, this.radius);
  }
}

// Rectangle.ts (RefinedAbstraction)
export class Rectangle extends Shape {
  private x: number;
  private y: number;
  private width: number;
  private height: number;

  constructor(
    renderer: IRenderer,
    x: number,
    y: number,
    width: number,
    height: number
  ) {
    super(renderer);
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }

  draw() {
    this.renderer.renderRectangle(this.x, this.y, this.width, this.height);
  }
}

const opengl = new OpenGLRenderer();
const directx = new DirectXRenderer();

const shapes = [
  new Circle(opengl, 10, 10, 5),
  new Rectangle(opengl, 20, 20, 10, 15),
  new Circle(directx, 30, 30, 8),
  new Rectangle(directx, 40, 40, 20, 25),
];

shapes.forEach((shape) => shape.draw());
