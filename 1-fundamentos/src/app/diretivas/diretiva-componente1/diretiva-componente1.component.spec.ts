import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiretivaComponente1Component } from './diretiva-componente1.component';

describe('DiretivaComponente1Component', () => {
  let component: DiretivaComponente1Component;
  let fixture: ComponentFixture<DiretivaComponente1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DiretivaComponente1Component]
    });
    fixture = TestBed.createComponent(DiretivaComponente1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
