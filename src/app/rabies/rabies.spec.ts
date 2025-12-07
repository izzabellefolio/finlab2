import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rabies } from './rabies';

describe('Rabies', () => {
  let component: Rabies;
  let fixture: ComponentFixture<Rabies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rabies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rabies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
