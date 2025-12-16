import { Routes } from '@angular/router';
import { MenuCategory } from './menu-category/menu-category';
import { Menu } from './menu';

export const routes: Routes = [
  {
    path: '',
    component: Menu,
    children: [
      { path: '', redirectTo: 'menu-category', pathMatch: 'full' },
      { path: '/menu/menu-category', component: MenuCategory }
      
    ],
  },
];