import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewChildren1Component } from './view-children1/view-children1.component';



@NgModule({
  declarations: [
    ViewChildren1Component
  ],
  imports: [
    CommonModule
  ], exports: [
    ViewChildren1Component
  ]
})
export class ViewChildrenModule { }
