import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  homeImages = {
    hero: 'images/home.jpeg'
  };
  private router = inject(Router);

  goToMenu() {
    this.router.navigate(['menu']);
  }

}
