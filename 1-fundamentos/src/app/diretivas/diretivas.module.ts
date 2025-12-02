import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DiretivaComponente1Component } from './diretiva-componente1/diretiva-componente1.component';



@NgModule({
  declarations: [
  
    DiretivaComponente1Component
  ],
  imports: [
    CommonModule
  ],
  exports: [DiretivaComponente1Component
  ]
})
export class DiretivasModule { }
