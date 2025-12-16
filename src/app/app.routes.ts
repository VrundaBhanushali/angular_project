import { Routes } from '@angular/router';
import { About } from './about/about';
import { Menu } from './menu/menu';
import { MenuCategory } from './menu/menu-category/menu-category';
import { Gallery } from './gallery/gallery';
import { Contact } from './contact/contact';
import { Reservation } from './reservation/reservation';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
   {
    path: 'home',
    loadChildren: () =>
      import('./home/home.routes').then(m => m.routes),
  }, 

 
  { path: 'about', component: About },

  {
    path: 'menu',
    component: Menu,
    children: [
      { path: 'menu-category', component: MenuCategory }
    ]
  },

  { path: 'gallery', component: Gallery },
  { path: 'contact', component: Contact },
  { path: 'reservation', component: Reservation },

  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: PageNotFound }

];
