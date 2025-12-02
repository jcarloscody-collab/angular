import { ChangeDetectorRef, Component } from '@angular/core';

@Component({
  selector: 'app-template1',
  templateUrl: './template1.component.html',
  styleUrl: './template1.component.scss'
})
export class Template1Component {

  twowaydatabiding = 'twowaydatabiding'
  constructor( private _cD: ChangeDetectorRef){}

  changeDetection(){
    this._cD.detectChanges()
  }

  passagemValor(param: HTMLInputElement){
    param.value = param.value+ "  Atualizaod"
  }
}
