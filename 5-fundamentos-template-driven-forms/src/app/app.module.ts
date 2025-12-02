import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { InputTextComponent } from './1-input-text/input-text.component';
import { FormularioComponent } from './formulario/formulario.component';
import { CheckboxComponent } from './2-checkbox/checkbox.component';

@NgModule({
  declarations: [
    AppComponent,
    InputTextComponent,
    FormularioComponent,
    CheckboxComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
