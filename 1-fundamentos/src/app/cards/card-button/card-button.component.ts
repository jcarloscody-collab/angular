import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-card-button',
  templateUrl: './card-button.component.html',
  styleUrls: ['./card-button.component.scss']
})
export class CardButtonComponent {

  @Output() clickButtonEmitter = new EventEmitter<MouseEvent>()
  @Input() descricao: String = 'default';
  
  clickButton(param: MouseEvent){
    console.log("Instrução interna do butao")
    this.clickButtonEmitter.emit(param)
  }
}
