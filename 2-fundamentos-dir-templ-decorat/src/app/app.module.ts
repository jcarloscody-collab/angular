import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TemplatesAngularModule } from './templates-angular/templates-angular.module';
import { ViewChildModule } from './view-child/view-child.module';
import { ViewChildrenModule } from './view-children/view-children.module';
import { DiretivasModule } from './diretivas/diretivas.module';
import { ElementRefModule } from './element-ref/element-ref.module';


@NgModule({
  declarations: [
    AppComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    TemplatesAngularModule,
    ViewChildModule,
    ViewChildrenModule,
    DiretivasModule,
    ElementRefModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
