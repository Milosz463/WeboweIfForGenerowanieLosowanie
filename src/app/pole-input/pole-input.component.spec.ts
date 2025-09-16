import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoleInputComponent } from './pole-input.component';

describe('PoleInputComponent', () => {
  let component: PoleInputComponent;
  let fixture: ComponentFixture<PoleInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoleInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoleInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
