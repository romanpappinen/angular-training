function arraySum(arr: number[]): number {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(arraySum([5, 5, 1, 3]));

function print(name: string, occupation: string, wage: number): string {
  return `Hey, ${name}. You are an ${occupation.toLowerCase()} and your hourly wage is ${wage} dollars.`;
}
console.log(print('Sam', 'Engineer', 25));

function printTS(name: string, occupation: string, wage: number): string {
  return `Hey, ${name}. You are an ${occupation.toLowerCase()} and your hourly wage is ${wage} dollars.`;
}
console.log(printTS('Sam', 'Engineer', 25));

function convertShoeSize(usSize: number): number {
  const offset = 33;
  return usSize + offset;
}
console.log(convertShoeSize(8));

type ArrayValues = {
  sum: number;
  count: number;
};

function calcArray(arr: number[]): ArrayValues {
  const sum = arr.reduce((acc, num) => acc + num, 0);
  const count = arr.length;
  return { sum, count };
}

const arrayNumbers: number[] = [1, 5, 5, 5, 6];
const test = calcArray(arrayNumbers);
console.log(`Sum: ${test.sum} & count: ${test.count}`);

function castValue(value: unknown) {
  if (typeof value === 'string') {
    let stringValue: string = value as string;
    console.log(stringValue);
  } else if (typeof value === 'number') {
    let numberValue: number = value as number;
    console.log(numberValue);
  } else {
    console.log('Sorry, this is an unsupported type');
  }
}

castValue('Word');
castValue(525);
castValue(false);

class Values {
  a: number;
  b: number;

  constructor(a: number, b: number) {
    this.a = a;
    this.b = b;
  }
}

class Calculator {
  add(v: Values): number {
    return v.a + v.b;
  }
  subtract(v: Values): number {
    return v.a - v.b;
  }
  multiply(v: Values): number {
    return v.a * v.b;
  }
  divide(v: Values): number {
    if (v.b === 0) {
      console.log('Error: division by zero');
      return 0;
    }
    return v.a / v.b;
  }
}

const values = new Values(10, 5);
const calc = new Calculator();
console.log(calc.add(values));
console.log(calc.subtract(values));
console.log(calc.multiply(values));
console.log(calc.divide(values));
