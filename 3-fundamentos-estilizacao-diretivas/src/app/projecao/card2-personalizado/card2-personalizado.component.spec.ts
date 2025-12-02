import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Card2PersonalizadoComponent } from './card2-personalizado.component';

describe('Card2PersonalizadoComponent', () => {
  let component: Card2PersonalizadoComponent;
  let fixture: ComponentFixture<Card2PersonalizadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Card2PersonalizadoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Card2PersonalizadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
