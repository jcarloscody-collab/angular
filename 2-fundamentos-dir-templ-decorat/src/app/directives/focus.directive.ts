import { AfterViewInit, Directive, ElementRef, HostBinding, HostListener, Input, OnInit } from "@angular/core";

@Directive({
    selector:'[appFocus]',
    host:{
        
    },
})
export class FocusDirective implements OnInit, AfterViewInit {

    // @HostBinding('style.background')
    // bgColor = 'blue'

    // @HostBinding('textContent')
    // txtContent = 'txttt Contenttt'

    constructor(private readonly _elRef: ElementRef){}
    ngAfterViewInit() {
        const inputList = this._elRef.nativeElement.querySelectorAll('input') as HTMLInputElement[]
console.log('asçdkjlnasçdjnçalnjscdçlsjn')
        // inputList[1].focus()
        inputList[0].value = 'asdfasd'
    }

    ngOnInit() {
       
    }
   
    
}