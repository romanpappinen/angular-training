import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-countries',
  imports: [NgFor],
  templateUrl: './countries.html',
  styleUrl: './countries.css',
})
export class Countries {
  items: string[] = ['Finland', 'Sweden', 'Estonia', 'Spain', 'Japan'];
}
