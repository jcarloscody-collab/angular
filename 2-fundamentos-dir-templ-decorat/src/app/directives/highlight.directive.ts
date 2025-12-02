import { Directive, HostBinding, HostListener, Input } from "@angular/core";

@Directive({
    selector:'[appHighlight]'
})
export class HighlightDirective {
    // @HostBinding('style.background-color') bgColorr = 'red' //MODIFICA PROPRIEDADES/ATRIBUTOS

    @HostBinding('style') bgColor = 'background-color: red;'

    @HostBinding('disabled') disable = false

   

    @HostListener('mouseover',['$event']) onMouseOver(){
        this.bgColor = 'background-color:orange'
    }


    @HostListener('mouseout',['$event', '"kkkk"']) onMouseOut(param: MouseEvent, param2: string){
        this.bgColor = 'background-color:red'
        console.log(param)
        console.log(param2)
    }

    //Passagem de Parametro para Diretiva
    @Input()
    backGround: string = ''
    @Input()
    txtColor: string = ''

    // @HostBinding('style.backgroundColor')
    // bgColorP: string = ''

    @HostBinding('style.color')
    bgColorT: string = ''

    @HostListener('focus')
    focus(){
        this.bgColor = this.backGround
        this.bgColorT = this.txtColor
    }

    @HostListener('blur')
    blur(){
        console.log('blur(){')
        this.bgColor = 'background-color: white;'
        this.bgColorT = 'red'
    }
    
}