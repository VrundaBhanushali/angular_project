import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
 protected name="Please Fill The Contanct Details"; 
 protected username='';
 protected email='';
 protected  address='';
 protected Name = signal ('Hello Its Coffe Time!!!');
}
