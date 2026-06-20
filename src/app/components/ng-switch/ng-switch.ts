import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-switch',
  templateUrl: './ng-switch.html',
  styleUrl: './ng-switch.css',
})
export class NgSwitchComponent {
  view: string = 'default';
  clickCount: number = 0;

  setView(v: string) {
    this.view = v;
    this.clickCount++;
  }
}
