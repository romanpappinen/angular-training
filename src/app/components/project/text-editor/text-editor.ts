import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-text-editor',
  imports: [FormsModule, NgIf],
  templateUrl: './text-editor.html',
  styleUrl: './text-editor.css',
})
export class TextEditor {
  text: string = '';

  toUpperCase() {
    this.text = this.text.toUpperCase();
  }
  toLowerCase() {
    this.text = this.text.toLowerCase();
  }
  reverse() {
    this.text = this.text.split('').reverse().join('');
  }
  clear() {
    this.text = '';
  }
  wordCount() {
    return this.text.trim() === '' ? 0 : this.text.trim().split(/\s+/).length;
  }
}
