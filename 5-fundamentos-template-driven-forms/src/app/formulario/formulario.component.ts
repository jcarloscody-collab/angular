import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.scss'
})
export class FormularioComponent implements AfterViewInit{

  @ViewChild('f') form!: NgForm;


  ngAfterViewInit() {
    console.log(this.form)
  }

  onSubmit(param: NgForm){
    console.log(param)
    param.value['in'] = "alterado" //FICA alterado apenas no objeto do value, nao afetando o value do proprio componente
  }
}
