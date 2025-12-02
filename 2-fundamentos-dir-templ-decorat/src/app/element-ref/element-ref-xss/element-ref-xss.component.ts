import { Component, ElementRef, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-element-ref-xss',
  templateUrl: './element-ref-xss.component.html',
  styleUrl: './element-ref-xss.component.scss'
})
export class ElementRefXssComponent {
constructor(private readonly _el: ElementRef,
  private readonly _render2: Renderer2
){}
  createElXss(input: string){
    const divEl = document.createElement('div')
    divEl.innerHTML = input

    this._el.nativeElement.appendChild(divEl)
  }

  createElCorrectly(input: string){
    const divEl = this._render2.createElement('div')
    const txt = this._render2.createText(input)

    this._render2.appendChild(divEl, txt)
    this._render2.setStyle(divEl, 'color', 'white')
    this._render2.addClass(divEl, 'bg-red-sem-xss')

    this._render2.appendChild(this._el.nativeElement, divEl)
  }
}
