// demo.ts

/**
 * 一个简单的 TypeScript 示例文件
 */

// 定义一个接口
interface Person {
  name: string;
  age: number;
}

// 创建一个类
class Greeter {
  greeting: string;

  constructor(message: string) {
    this.greeting = message;
  }

  greet(person: Person): string {
    return `${this.greeting}, ${person.name}! You are ${person.age} years old.`;
  }
}

// 使用示例
const greeter = new Greeter("Hello");

const user: Person = {
  name: "Alice",
  age: 30
};

console.log(greeter.greet(user));

// 简单的函数示例
function add(a: number, b: number): number {
  return a + b;
}

console.log(`5 + 3 = ${add(5, 3)}`);