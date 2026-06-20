import { Component } from '@angular/core';
import { Weather } from './components/weather/weather';
import { Weather2 } from './components/weather2/weather2';
import { EventBinding } from './components/event-binding/event-binding';
import { RandomNumber } from './components/random-number/random-number';
import { Divider } from './components/divider/divider';
import { Pipes } from './components/pipes/pipes';
import { JsonPipeComponent } from './components/json-pipe/json-pipe';
import { CustomPipeComponent } from './components/custom-pipe/custom-pipe';
import { NgSwitchComponent } from './components/ng-switch/ng-switch';
import { TextColor } from './directives/text-color';
import { FontSize } from './directives/font-size';
import { ImageToggle } from './components/image-toggle/image-toggle';
import { Countries } from './components/countries/countries';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';


  @Component({
    selector: 'app-root',
    imports: [
      Weather,
      Weather2,
      EventBinding,
      RandomNumber,
      Divider,
      Pipes,
      JsonPipeComponent,
      CustomPipeComponent,
      TextColor,
      FontSize,
      ImageToggle,
      Countries,
      NgSwitchComponent,
      RouterOutlet,
      RouterLink,
      RouterLinkActive,
    ],
    templateUrl: './app.html',
    styleUrl: './app.css',
  })
  export class App {
    title = 'Fundamentals of Angular';
    name = 'Roman';
    yesterdayWeather: string = 'Yesterday it was 10 degrees and cloudy';
    randomResult: number = 10;
  };
