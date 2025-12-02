import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElementRef1Component } from './element-ref1.component';

describe('ElementRef1Component', () => {
  let component: ElementRef1Component;
  let fixture: ComponentFixture<ElementRef1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ElementRef1Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ElementRef1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
