import { Component, Output, EventEmitter } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-random-number',
  imports: [NgIf, FormsModule],
  templateUrl: './random-number.html',
  styleUrl: './random-number.css',
})
export class RandomNumber {
  @Output() resultChange = new EventEmitter<number>();
  randomNumber: number = 0;
  inputNumber: number = 0;
  result: number | null = null;

  generate() {
    this.randomNumber = Math.floor(Math.random() * 100);
    this.result = this.randomNumber + this.inputNumber;
    this.resultChange.emit(this.result);
  }
}
