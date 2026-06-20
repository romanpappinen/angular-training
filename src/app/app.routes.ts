import { Routes } from '@angular/router';
import { About } from './components/cv/about/about';
import { Skills } from './components/cv/skills/skills';
import { Experience } from './components/cv/experience/experience';
import { Home } from './components/project/home/home';
import { Calculator } from './components/project/calculator/calculator';
import { TextEditor } from './components/project/text-editor/text-editor';
import { WeatherApi } from './components/project/weather-api/weather-api';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'calculator', component: Calculator },
  { path: 'text-editor', component: TextEditor },
  { path: 'weather', component: WeatherApi },
  { path: 'about', component: About },
  { path: 'skills', component: Skills },
  { path: 'experience', component: Experience },
];
