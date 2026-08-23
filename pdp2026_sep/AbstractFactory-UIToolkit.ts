// UIElement.ts (AbstractProduct)
export interface UIElement {
  render(): void;
}

// Windows UI elements (ConcreteProducts)
export class WindowsButton implements UIElement {
  render(): void {
    console.log('Rendering a Windows button');
  }
}

export class WindowsCheckbox implements UIElement {
  render(): void {
    console.log('Rendering a Windows checkbox');
  }
}

export class WindowsTextbox implements UIElement {
  render(): void {
    console.log('Rendering a Windows textbox');
  }
}

// MacOS UI elements (ConcreteProducts)
export class MacOSButton implements UIElement {
  render(): void {
    console.log('Rendering a MacOS button');
  }
}

export class MacOSCheckbox implements UIElement {
  render(): void {
    console.log('Rendering a MacOS checkbox');
  }
}

export class MacOSTextbox implements UIElement {
  render(): void {
    console.log('Rendering a MacOS textbox');
  }
}

// Linux UI elements (ConcreteProducts)
export class LinuxButton implements UIElement {
  render(): void {
    console.log('Rendering a Linux button');
  }
}

export class LinuxCheckbox implements UIElement {
  render(): void {
    console.log('Rendering a Linux checkbox');
  }
}

export class LinuxTextbox implements UIElement {
  render(): void {
    console.log('Rendering a Linux textbox');
  }
}

// UIFactory.ts (AbstractFactory)
export interface UIFactory {
  createButton(): UIElement;
  createCheckbox(): UIElement;
  createTextbox(): UIElement;
}

// WindowsFactory.ts (ConcreteFactory)
export class WindowsFactory implements UIFactory {
  createButton(): UIElement {
    return new WindowsButton();
  }
  createCheckbox(): UIElement {
    return new WindowsCheckbox();
  }
  createTextbox(): UIElement {
    return new WindowsTextbox();
  }
}

// MacOSFactory.ts (ConcreteFactory)
export class MacOSFactory implements UIFactory {
  createButton(): UIElement {
    return new MacOSButton();
  }
  createCheckbox(): UIElement {
    return new MacOSCheckbox();
  }
  createTextbox(): UIElement {
    return new MacOSTextbox();
  }
}

// LinuxFactory.ts (ConcreteFactory)
export class LinuxFactory implements UIFactory {
  createButton(): UIElement {
    return new LinuxButton();
  }
  createCheckbox(): UIElement {
    return new LinuxCheckbox();
  }
  createTextbox(): UIElement {
    return new LinuxTextbox();
  }
}

function getFactoryForPlatform(
  platform: 'windows' | 'macos' | 'linux',
): UIFactory {
  switch (platform) {
    case 'windows':
      return new WindowsFactory();
    case 'macos':
      return new MacOSFactory();
    case 'linux':
      return new LinuxFactory();
  }
}

function renderApplicationUI(factory: UIFactory): void {
  const button = factory.createButton();
  const checkbox = factory.createCheckbox();
  const textbox = factory.createTextbox();

  button.render();
  checkbox.render();
  textbox.render();
}

const currentPlatform: 'windows' | 'macos' | 'linux' = 'macos';
const factory = getFactoryForPlatform(currentPlatform);

renderApplicationUI(factory);
