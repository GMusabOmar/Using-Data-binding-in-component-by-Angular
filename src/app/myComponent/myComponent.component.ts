import { Component } from '@angular/core';

@Component({
  selector: 'app-mycomponent',
  templateUrl: './myComponent.component.html',
  standalone: false,
})
export class myComponent {
  DataBinding = 'This is my First DataBinding';
  linkPage = 'https://www.google.com/';
  isDisable = false;
  onClick() {
    alert('This is my alert');
    this.isDisable = true;
  }
}
