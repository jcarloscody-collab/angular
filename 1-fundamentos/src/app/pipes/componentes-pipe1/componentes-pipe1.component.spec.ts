import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentesPipe1Component } from './componentes-pipe1.component';

describe('ComponentesPipe1Component', () => {
  let component: ComponentesPipe1Component;
  let fixture: ComponentFixture<ComponentesPipe1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ComponentesPipe1Component]
    });
    fixture = TestBed.createComponent(ComponentesPipe1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
