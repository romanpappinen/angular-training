import { Routes } from '@angular/router';
import { About } from './components/cv/about/about';
import { Skills } from './components/cv/skills/skills';
import { Experience } from './components/cv/experience/experience';

export const routes: Routes = [
  { path: '', redirectTo: 'about', pathMatch: 'full' },
  { path: 'about', component: About },
  { path: 'skills', component: Skills },
  { path: 'experience', component: Experience },
];
