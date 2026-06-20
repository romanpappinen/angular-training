import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-weather-api',
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './weather-api.html',
  styleUrl: './weather-api.css',
})
export class WeatherApi {
  submitted = false;
  score = 0;
  answers: string[] = ['', '', ''];

  questions = [
    {
      question: 'What does HTML stand for?',
      options: [
        'Hyper Text Markup Language',
        'High Tech Modern Language',
        'Hyper Transfer Markup Language',
      ],
      correct: 'Hyper Text Markup Language',
    },
    {
      question: 'Which language is used for styling web pages?',
      options: ['JavaScript', 'CSS', 'Python'],
      correct: 'CSS',
    },
    {
      question: 'What is Angular built with?',
      options: ['Java', 'Ruby', 'TypeScript'],
      correct: 'TypeScript',
    },
  ];

  submit() {
    this.submitted = true;
    this.score = this.questions.filter((q, i) => this.answers[i] === q.correct).length;
  }

  reset() {
    this.submitted = false;
    this.score = 0;
    this.answers = ['', '', ''];
  }
}
