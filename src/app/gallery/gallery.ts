import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  galleryImages = {
    freshBrew: 'images/fresh_brew.jpg',
    cozyVibes: 'images/cozy_vibes.jpg',
    latteArt: 'images/latte_art.jpg',
    premiumBeans: 'images/premium_beans.jpg',
    freshPastries: 'images/fresh_pastries.jpg',
    coffeeBrew: 'images/coffe_brew.jpg',
    cafeMood: 'images/cafe_mood.jpg',
    morningCoffee: 'images/morning_coffee.jpg'
  };

}
