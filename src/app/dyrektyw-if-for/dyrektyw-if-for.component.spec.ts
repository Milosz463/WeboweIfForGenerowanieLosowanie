import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DyrektywIfForComponent } from './dyrektyw-if-for.component';

describe('DyrektywIfForComponent', () => {
  let component: DyrektywIfForComponent;
  let fixture: ComponentFixture<DyrektywIfForComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DyrektywIfForComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DyrektywIfForComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
