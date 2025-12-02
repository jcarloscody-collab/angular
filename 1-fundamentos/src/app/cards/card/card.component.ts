import { Component, Input, ViewEncapsulation } from '@angular/core';

interface IPlano {
  infos: IInfos;
}

interface IInfos {
  tipo: string;
}

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],///pega o último style ou o mais específico
  encapsulation: ViewEncapsulation.None
})
export class CardComponent {
  tipo = 'simples'; //binding por interpolacao= {{}}
  preco = 100;
  plano: IPlano = {
    infos: {
      tipo: 'sdsd'
    }
  }

  @Input({required: false}) plPrice: number = 0;
  @Input({transform: (value: string)=> value + ',,,000'}) plPriceTransform: number = 0;

  private _plType: string = ''

  @Input({alias: 'aliasInput'}) 
  set plType(value: string){
     this._plType = value.toUpperCase();
  }

  
  get plType() : string {
    return  this._plType
  }

  getPrice = () => 'R$ ' + this.preco + ',00';

  clickButtonRecevied(param: MouseEvent){
    console.log('clickButtonRecevied  ' + param)
    console.log(param)
  }
}
