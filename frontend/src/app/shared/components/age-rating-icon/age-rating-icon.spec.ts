import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgeRatingIcon } from './age-rating-icon';

describe('AgeRatingIcon', () => {
  let component: AgeRatingIcon;
  let fixture: ComponentFixture<AgeRatingIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgeRatingIcon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgeRatingIcon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
