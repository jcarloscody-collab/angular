import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { CardsModule } from './cards/cards.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TwoWayDataBindingModule } from './two-way-data-binding/two-way-data-binding.module';
import { DiretivasModule } from './diretivas/diretivas.module';
import { PipesModule } from './pipes/pipes.module';

@NgModule({
  
  declarations: [ //componentes, pipes, diretivas
    AppComponent,
  ],
  imports: [ //outros modulos
    BrowserModule,
    CardsModule,
    BrowserAnimationsModule,
    TwoWayDataBindingModule,
    DiretivasModule,
    PipesModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

