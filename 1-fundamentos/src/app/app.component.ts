import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = '1-fundamentos';
  cardSimples = "Simples sd"
  cardValue = 100;

  interceptar(param: string){
    this.cardSimples = param
  }
}
