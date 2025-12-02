import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentesPipe1Component } from './componentes-pipe1/componentes-pipe1.component';
import { StatusClassPipe } from './pipes/status-class.pipe';



@NgModule({
  declarations: [
    ComponentesPipe1Component,
    StatusClassPipe
  ],
  imports: [
    CommonModule
  ],
  exports: [ComponentesPipe1Component]
})
export class PipesModule { }
