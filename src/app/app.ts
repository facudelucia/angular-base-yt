import { Component } from '@angular/core';
import { CustomPipe } from './custom.pipe';

@Component({
  selector: 'app-root',
  imports: [CustomPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'angular-app';
}
