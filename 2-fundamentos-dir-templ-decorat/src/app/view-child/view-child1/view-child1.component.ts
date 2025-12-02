import { AfterViewInit, Component, ElementRef, OnInit, ViewChild, ViewChildren } from '@angular/core';
import { ViewChild2Component } from '../view-child2/view-child2.component';

@Component({
  selector: 'app-view-child1',
  templateUrl: './view-child1.component.html',
  styleUrl: './view-child1.component.scss'
})
export class ViewChild1Component implements OnInit, AfterViewInit {

  

  @ViewChild('meuInput')
  meuInput!: ElementRef<HTMLInputElement>;

  @ViewChild('filhoCompon')
  filhoCompon!: ViewChild2Component

    @ViewChild('meuInputOnInit', {static: true})//dispara a partir do lifecycle do onInit. não vale para biding dinamico como o ngIf
  meuInputOnInit!: ElementRef<HTMLInputElement>

  constructor(){}

  ngAfterViewInit(): void {
    this.meuInput.nativeElement.focus()
  }

  ngOnInit(): void {
    this.meuInputOnInit.nativeElement.value = 'disparado no onInit'
  }

  updateInputText(){
    console.log(this.meuInput.nativeElement.value)
     this.meuInput.nativeElement.value =   this.meuInput.nativeElement.value + 'update'
     this.meuInput.nativeElement.focus()
  }

  filho(){
    this.filhoCompon.hello()
  }
}

