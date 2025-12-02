import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewChild1Component } from './view-child1/view-child1.component';
import { ViewChild2Component } from './view-child2/view-child2.component';



@NgModule({
  declarations: [
    ViewChild1Component,
    ViewChild2Component
  ],
  imports: [
    CommonModule
  ], 
  exports: [ViewChild1Component, ViewChild2Component]
})
export class ViewChildModule { }
