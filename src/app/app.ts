import { Component } from '@angular/core';
import { ButtonComponent } from "./button/button.component";

@Component({
  selector: 'app-root',
  imports: [ButtonComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'angular-app';
}
