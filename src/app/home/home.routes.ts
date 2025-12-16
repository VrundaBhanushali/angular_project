import { Routes } from '@angular/router';
import { Home } from './home';
//import { Services } from './services/services';
import { HomeHero } from './home-hero/home-hero';
import { Highlights } from './highlights/highlights';

export const routes: Routes = [

  {
    path: '',
    component: Home,
    children: [
      { path: 'home-hero', component: HomeHero },
      { path: 'highlights', component: Highlights },
    ],
  },
];