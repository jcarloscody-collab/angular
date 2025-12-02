import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipeTextoComponent } from './pipe-texto.component';

describe('PipeTextoComponent', () => {
  let component: PipeTextoComponent;
  let fixture: ComponentFixture<PipeTextoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PipeTextoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PipeTextoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
