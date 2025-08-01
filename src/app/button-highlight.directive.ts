import { Directive, ElementRef, Renderer2 } from "@angular/core";

@Directive({
    selector: 'button[appButtonHighlight]',
    standalone: true,
    host: {
        '(mouseenter)': 'onMouseEnter()',
        '(mouseleave)': 'onMouseLeave()'
    }
})
export class ButtonHighlightDirective {

    constructor(private el: ElementRef, private renderer: Renderer2) {
        console.log('Button Highlight works!')
    }

    onMouseEnter() {
        this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'red')
    }

    onMouseLeave() {
        this.renderer.removeStyle(this.el.nativeElement, 'backgroundColor')
    }

}