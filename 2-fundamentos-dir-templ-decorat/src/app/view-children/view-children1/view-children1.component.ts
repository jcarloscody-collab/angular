import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-view-children1',
  templateUrl: './view-children1.component.html',
  styleUrl: './view-children1.component.scss'
})
export class ViewChildren1Component implements AfterViewInit{
  
  buttonsList = [
    'sd','asd','lsd'
  ]

  @ViewChildren('meuButton')
  buttons!: QueryList<ElementRef<HTMLButtonElement>>;

  ngAfterViewInit(): void {
    console.log(this.buttons.toArray())
  }

  clique(event: Event){
    const btnE= event.target as HTMLButtonElement;

    btnE.style.background = 'orange'
    btnE.style.color = 'white'
  }

  reset(){
    // for (let index = 0; index < this.buttons.toArray().length; index++) {
    //    this.buttons.toArray()[index].nativeElement.style.backgroundColor = '';
    //   this.buttons.toArray()[index].nativeElement.style.color = 'black'
    // }
    this.buttons.forEach((b)=>{
      b.nativeElement.style.backgroundColor = ''
      b.nativeElement.style.color = 'black'
    })
  }
}
