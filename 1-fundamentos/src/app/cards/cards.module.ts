import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardButtonComponent } from './card-button/card-button.component';
import { CardComponent } from './card/card.component';
import { Card2Component } from './card2/card2.component';
import { MatSliderModule } from "@angular/material/slider";


@NgModule({
  declarations: [//componentes, pipes, diretivas, services
    CardButtonComponent,
    CardComponent,
    Card2Component,
  ],
  imports: [//modulos
    CommonModule,
    MatSliderModule
  ],
  exports: [
    CardButtonComponent,
    CardComponent,
    Card2Component
  ]
})
export class CardsModule { }
