import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { User } from './types/user';
import { UserStore } from './store/user-store';
import { empty } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularCrudSignal');

  formBuilder=inject(FormBuilder);
  userForm!: FormGroup;
  userStore: UserStore;
  selectedUser!: User | null;

  constructor() {
    this.userForm = this.formBuilder.group({
      title : [],
      body : [],
    });
    this.userStore = new UserStore();
  }

  // function to submit data
  save() {
    let formValues = this.userForm.value
    console.log(formValues);
    console.log(formValues.title);
    if(formValues.title && formValues.body !== empty) {
      if(this.selectedUser) {
        formValues.id = this.selectedUser.id
        this.userStore.updateUser(formValues);
      } else {
        this.userStore.addUser(formValues);
      }
    } else {
      alert('Please Fill the form');
    }
    // this.userForm.reset();
    this.clearForm();
  }

  // function to clear form
  clearForm() {
    this.userForm.reset();
    this.selectedUser = null;
  }

  editUser(user:User) {
    this.userForm.patchValue(user);
    this.selectedUser = user;
  }

  deleteUser(user:User) {
    this.userStore.deleteUser(user);
  }
}
