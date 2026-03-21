class Logger {
  private static instance: Logger;
  private logs: string[] = [];

  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }

    return Logger.instance;
  }

  public log(message: string) {
    const timestamp = new Date().toISOString();
    
    this.logs.push(`${timestamp} - ${message}`);
    console.log(`${timestamp} - ${message}`);
  }

  public getLogs() {
    return this.logs;
  }
}

const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance();

logger1.log('App started');
logger2.log('User clicked button');

console.log(logger1 === logger2); // true
console.log(logger1.getLogs());
