import { ElementRef, Injectable } from "@angular/core";
import { ViewChildrenModule } from "../view-children/view-children.module";

@Injectable({
    providedIn:ViewChildrenModule
})
export class TesteService {
      constructor(){
    
      }
    
      
    create( _elRef: ElementRef){
         const newDiv = document.createElement('div')
    newDiv.textContent = 'Sou a nova Div! DO SERVICE'
    newDiv.classList.add('bg-red')
    _elRef.nativeElement.appendChild(newDiv)
    }
}