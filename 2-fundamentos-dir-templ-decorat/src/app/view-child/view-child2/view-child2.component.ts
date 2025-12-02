import { Component } from '@angular/core';

@Component({
  selector: 'app-view-child2',
  templateUrl: './view-child2.component.html',
  styleUrl: './view-child2.component.scss'
})
export class ViewChild2Component {
  message: string = 'FILHO'

  hello(){
    alert('o FILHO diz oi ao pai')
  }
}
