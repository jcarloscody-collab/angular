import { Component } from '@angular/core';

@Component({
  selector: 'app-diretiva-componente1',
  templateUrl: './diretiva-componente1.component.html',
  styleUrls: ['./diretiva-componente1.component.scss']
})
export class DiretivaComponente1Component {
  showD = false
itemSelected = -1
  listPessoas = [
    {
      name: 'Fe',
      idade: 213
    },
    {
      name: 'Fe',
      idade: 213
    }
  ]
  showDiv() {
    this.showD = !this.showD
  }

  itemSelecionado(param: any, i: number) {
 console.log(param?.name)
 console.log(i)
 this.itemSelected = i
  }
}
