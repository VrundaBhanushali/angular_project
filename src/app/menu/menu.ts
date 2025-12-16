import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-menu',
  imports: [RouterOutlet],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {

menuImages = {
    espresso: 'images/espresso.jpg',
    cappuccino: 'images/cappuccino.jpg',
    latte: 'images/latte.jpg',

    chocoCroissant: 'images/choco-croissant.jpg',
    muffin: 'images/muffin.jpg',
    bananaBread: 'images/banana-bread.jpg',

    matchaLatte: 'images/matcha-latte.jpg',
    hotChocolate: 'images/hot-chocolate.jpg',
    chaiLatte: 'images/chai-latte.jpg'
  };

  private router = inject(Router);

  viewMenu() {
    this.router.navigate(['/menu/menu-category']); 
  }

  
}
