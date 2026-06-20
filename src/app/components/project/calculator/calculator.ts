import { Component } from '@angular/core';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.html',
  styleUrl: './calculator.css',
})
export class Calculator {
  display: string = '0';
  firstNumber: number | null = null;
  operator: string | null = null;
  newNumber: boolean = false;

  addNumber(num: string) {
    if (this.newNumber) {
      this.display = num;
      this.newNumber = false;
    } else {
      this.display = this.display === '0' ? num : this.display + num;
    }
  }

  setOperator(op: string) {
    this.firstNumber = parseFloat(this.display);
    this.operator = op;
    this.newNumber = true;
  }

  calculate() {
    if (this.firstNumber === null || this.operator === null) return;
    const second = parseFloat(this.display);
    let result = 0;
    switch (this.operator) {
      case '+':
        result = this.firstNumber + second;
        break;
      case '-':
        result = this.firstNumber - second;
        break;
      case '*':
        result = this.firstNumber * second;
        break;
      case '/':
        result = second !== 0 ? this.firstNumber / second : 0;
        break;
    }
    this.display = result.toString();
    this.firstNumber = null;
    this.operator = null;
    this.newNumber = true;
  }

  clear() {
    this.display = '0';
    this.firstNumber = null;
    this.operator = null;
    this.newNumber = false;
  }
}
