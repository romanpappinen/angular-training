import { Component } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-image-toggle',
  imports: [NgIf],
  templateUrl: './image-toggle.html',
  styleUrl: './image-toggle.css',
})
export class ImageToggle {
  showImage: boolean = false;

  toggle() {
    this.showImage = !this.showImage;
  }
}
