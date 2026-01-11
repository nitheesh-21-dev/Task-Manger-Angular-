import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RestrictInitialSpaceDirective } from './directives/restrict-initial-space.directive';



@NgModule({
  declarations: [
    RestrictInitialSpaceDirective
  ],
  imports: [
    CommonModule
  ],
  exports: [RestrictInitialSpaceDirective]
})
export class SharedModule { }
