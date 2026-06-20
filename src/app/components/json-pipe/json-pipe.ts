import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-json-pipe',
  imports: [JsonPipe],
  templateUrl: './json-pipe.html',
  styleUrl: './json-pipe.css',
})
export class JsonPipeComponent {
  testObject = { name: 'Sam', age: 51, job: 'Teacher' };
  testArray = [5, 15, 53, 1, 2];
}
