import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurrentMovies } from './current-movies';

describe('CurrentMovies', () => {
  let component: CurrentMovies;
  let fixture: ComponentFixture<CurrentMovies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrentMovies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurrentMovies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
