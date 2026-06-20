import { Component } from '@angular/core';
import { DatePipe, CurrencyPipe, PercentPipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-pipes',
  imports: [DatePipe, CurrencyPipe, PercentPipe, UpperCasePipe],
  templateUrl: './pipes.html',
  styleUrl: './pipes.css',
})
export class Pipes {
  today: Date = new Date();
  amount: number = 5365.75;
  percent: number = 0.111;
  name: string = 'roman';
}
