import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { TesteService } from '../../services/teste.service';

@Component({
  selector: 'app-element-ref1',
  templateUrl: './element-ref1.component.html',
  styleUrl: './element-ref1.component.scss'
})
export class ElementRef1Component implements OnInit, AfterViewInit{

  

  @ViewChild('minhaDiv')
  divEle! :ElementRef<HTMLDivElement>;

  constructor(private readonly _elRef: ElementRef,
    private readonly _testServ: TesteService,
  ){

  }

  ngOnInit(): void {
    const divEl = this._elRef.nativeElement.querySelector('#minhaDiv') as HTMLDivElement
    divEl.style.backgroundColor = 'red'
    divEl.textContent = 'kkkkkkkkkkkkkk'
    divEl.addEventListener('click', ()=>{
      alert('minhaDiv  clicada')
    })
  }

  ngAfterViewInit(): void {
    this.divEle.nativeElement.style.backgroundColor = 'orange'
    this.divEle.nativeElement.textContent = 'asdadas'
    this.divEle.nativeElement.classList.add('minha-classe')
    // this.createElement()
  }

  createElement(){
    const newDiv = document.createElement('div')
    newDiv.textContent = 'Sou a nova Div!'
    newDiv.classList.add('bg-red')
    this._elRef.nativeElement.appendChild(newDiv)

    this._testServ.create(this._elRef)
  }
}
