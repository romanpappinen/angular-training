import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomPipe } from '../../pipes/custom-pipe';


@Component({
  selector: 'app-custom-pipe',
  imports: [NgIf, FormsModule, CustomPipe],
  templateUrl: './custom-pipe.html',
  styleUrl: './custom-pipe.css',
})
export class CustomPipeComponent {
  inputText: string = '';
  show: boolean = false;

  transform() {
    this.show = true;
  }
}
