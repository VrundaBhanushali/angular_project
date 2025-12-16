import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reservation',
  imports: [FormsModule],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation {
 protected name="Please Fill The Details Correctly!!";
 protected reservationImage = 'images/reservation.jpg';
}
