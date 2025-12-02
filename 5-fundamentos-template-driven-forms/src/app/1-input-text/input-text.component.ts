import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-input-text',
  templateUrl: './input-text.component.html',
  styleUrl: './input-text.component.scss'
})
export class InputTextComponent implements AfterViewInit{
 
  title = '5-fundamentos-template-driven-forms';
  ngModelChange: String = 'as'
meuInputFormControlvalid: boolean = false
  @ViewChild('meuInputFormControl') inputEl!: NgModel;


 ngAfterViewInit() {
    this.meuInputFormControlvalid = this.inputEl.valid ??false
  }

  onChange(param: string){
    this.ngModelChange = param
    console.log(param)
  }

    onChange2(){
   
     this.meuInputFormControlvalid = this.inputEl.valid??false
  }
}