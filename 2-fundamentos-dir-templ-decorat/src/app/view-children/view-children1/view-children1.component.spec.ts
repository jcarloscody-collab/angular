import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewChildren1Component } from './view-children1.component';

describe('ViewChildren1Component', () => {
  let component: ViewChildren1Component;
  let fixture: ComponentFixture<ViewChildren1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewChildren1Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ViewChildren1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
