import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card1Component } from './card1/card1.component';
import { Card2PersonalizadoComponent } from './card2-personalizado/card2-personalizado.component';



@NgModule({
  declarations: [
    Card1Component,
    Card2PersonalizadoComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    Card1Component,
    Card2PersonalizadoComponent
  ]
})
export class ProjecaoModule { }
