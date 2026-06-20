import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event-binding',
  imports: [NgIf, FormsModule],
  templateUrl: './event-binding.html',
  styleUrl: './event-binding.css',
})
export class EventBinding {
  isGreen: boolean = true;
  showMessage: boolean = false;
  text: string = 'Hellooo';

  onClick() {
    this.isGreen = !this.isGreen;
    this.showMessage = !this.showMessage;
  }
}
