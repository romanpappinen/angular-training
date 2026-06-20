import { Component, Input } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-divider',
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './divider.html',
  styleUrl: './divider.css',
})
export class Divider {
  @Input() result: number = 0;
  divisor: number = 2;
  divResult: number | null = null;
  numbers = [2, 3, 4, 5, 6, 7, 8, 9, 10];

  divide() {
    this.divResult = this.result / this.divisor;
  }
}
