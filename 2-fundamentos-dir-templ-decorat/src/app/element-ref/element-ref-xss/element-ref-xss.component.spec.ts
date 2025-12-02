import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElementRefXssComponent } from './element-ref-xss.component';

describe('ElementRefXssComponent', () => {
  let component: ElementRefXssComponent;
  let fixture: ComponentFixture<ElementRefXssComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ElementRefXssComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ElementRefXssComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
