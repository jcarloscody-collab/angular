import { Component } from '@angular/core';

@Component({
  selector: 'app-componente1',
  templateUrl: './componente1.component.html',
  styleUrls: ['./componente1.component.scss']
})
export class Componente1Component {
  name: string = 'Felipe'

  changeName(param: string){
    console.log(param)
    this.name = param
  }
}
