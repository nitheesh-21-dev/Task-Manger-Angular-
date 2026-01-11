import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appRestrictInitialSpace]'
})
export class RestrictInitialSpaceDirective {

  constructor(private el: ElementRef) { }

  @HostListener('keydown', ['$event'])
  restrictSpace(event: KeyboardEvent){
    const input = this.el.nativeElement.value;

    if(event.key.startsWith(' ') && !input?.length){
      event.preventDefault();
    }
  }

}
