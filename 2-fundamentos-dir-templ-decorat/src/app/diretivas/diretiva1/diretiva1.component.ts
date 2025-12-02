import { Component } from '@angular/core';

@Component({
  selector: 'app-diretiva1',
  templateUrl: './diretiva1.component.html',
  styleUrl: './diretiva1.component.scss'
})
export class Diretiva1Component {
  addbg : boolean = true
  onMouseOver(){
    this.addbg = !this.addbg
  }
  onMouseOut(){this.addbg = !this.addbg}
}
