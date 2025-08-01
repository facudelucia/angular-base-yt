import { Component } from '@angular/core';
import { ButtonHighlightDirective } from '../button-highlight.directive';

@Component({
  selector: 'app-button',
  imports: [ButtonHighlightDirective],
  templateUrl: './button.component.html',
})
export class ButtonComponent {

}
