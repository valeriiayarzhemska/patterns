export abstract class FileSystemComponent {
  protected name: string;

  constructor(name: string) {
    this.name = name;
  }

  abstract getSize(): number;
  getName(): string {
    return this.name;
  }
  abstract print(indent?: string): void;
}

export class File extends FileSystemComponent {
  private size: number;

  constructor(name: string, size: number) {
    super(name);
    this.size = size;
  }

  getSize(): number {
    return this.size;
  }

  print(indent: string = ''): void {
    console.log(`${indent}- File: ${this.name} (${this.size} KB)`);
  }
}

export class Directory extends FileSystemComponent {
  private children: FileSystemComponent[] = [];

  constructor(name: string) {
    super(name);
  }

  add(component: FileSystemComponent): void {
    this.children.push(component);
  }

  getSize(): number {
    return this.children.reduce((acc, child) => acc + child.getSize(), 0);
  }

  print(indent: string = ''): void {
    console.log(`${indent}+ Directory: ${this.name}`);
    this.children.forEach((child) => child.print(indent + '  '));
  }
}

const root = new Directory('root');

const file1 = new File('file1.txt', 10);
const file2 = new File('file2.txt', 20);

const subDir = new Directory('subdir');
subDir.add(new File('file3.txt', 5));
subDir.add(new File('file4.txt', 15));

root.add(file1);
root.add(file2);
root.add(subDir);

root.print();
console.log(`Total size: ${root.getSize()} KB`);
