import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected name = "Please Fill The Contanct Details";
  protected username = '';
  protected email = '';
  protected address = '';
  protected Name = signal('Hello Its Coffe Time!!!');

  protected contacts: {
    name: string;
    email: string;
    address: string;
  }[] = [];
  editIndex: number | null = null;
  errorMessage = '';

  submitForm() {

    if (!this.username || !this.email || !this.address) {
      this.errorMessage = 'Please fill all details';
      return;
    }

    if (this.editIndex === null) {
      this.errorMessage = '';
      this.contacts.push({
        name: this.username,
        email: this.email,
        address: this.address

      });
    }
    else {
      this.contacts[this.editIndex] = {
        name: this.username,
        email: this.email,
        address: this.address
      };
      this.editIndex = null;
    }



    this.username = '';
    this.email = '';
    this.address = '';
  }

  deleteContact(index: number) {
    this.contacts.splice(index, 1);
  }
  editContact(index: number) {
    this.username = this.contacts[index].name;
    this.email = this.contacts[index].email;
    this.address = this.contacts[index].address;
    this.editIndex = index;
  }
}
