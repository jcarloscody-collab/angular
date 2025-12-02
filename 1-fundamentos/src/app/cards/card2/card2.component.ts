import { Component } from '@angular/core';

@Component({
  selector: 'app-card2',
  templateUrl: './card2.component.html',
  styleUrls: ['./card2.component.scss']
})
export class Card2Component {
  
propertybinding = "property-binding"
typeInput = "text"
isDisable = true
titleButton = "attribute bindinggggas"
disableButton = false;
widthButton = "300px"
backgroundColorButton = "red"
widthButtonSemPX = 300
green_b = true
 enableInput() {
  this.isDisable = !this.isDisable
}

keyupInput(param: KeyboardEvent){
  const a = param.target as HTMLInputElement
console.log(a.value)
console.log(param)
console.log(typeof param.target)
}
}
