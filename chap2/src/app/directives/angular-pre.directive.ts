import { Directive, Input, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[AngularPre]',
  standalone: true,
})
export class AngularPreDirective {
  @Input()
  highlightColor = '';

  private el = inject(ElementRef<HTMLElement>);

  constructor() {
    this.el.nativeElement.style.border = '1px solid black';
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight(this.highlightColor);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('');
  }

  private highlight(color: string): void {
    this.el.nativeElement.style.backgroundColor = color;
  }
}
