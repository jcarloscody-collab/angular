import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Diretiva1Component } from './diretiva1/diretiva1.component';
import { HighlightDirective } from '../directives/highlight.directive';



@NgModule({
  declarations: [
    Diretiva1Component,
    HighlightDirective
  ],
  imports: [
    CommonModule
  ], exports: [
    Diretiva1Component
  ]
})
export class DiretivasModule { }
