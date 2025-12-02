import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ElementRef1Component } from './element-ref1/element-ref1.component';
import { FocusDirective } from '../directives/focus.directive';
import { ElementRefXssComponent } from './element-ref-xss/element-ref-xss.component';



@NgModule({
  declarations: [
    ElementRef1Component,
    FocusDirective,
    ElementRefXssComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [ElementRef1Component, ElementRefXssComponent]
})
export class ElementRefModule { }
