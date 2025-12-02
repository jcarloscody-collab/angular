import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Diretiva1Component } from './diretiva1.component';

describe('Diretiva1Component', () => {
  let component: Diretiva1Component;
  let fixture: ComponentFixture<Diretiva1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Diretiva1Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Diretiva1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
