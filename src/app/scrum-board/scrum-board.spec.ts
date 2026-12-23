import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScrumBoard } from './scrum-board';

describe('ScrumBoard', () => {
  let component: ScrumBoard;
  let fixture: ComponentFixture<ScrumBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScrumBoard],
    }).compileComponents();

    fixture = TestBed.createComponent(ScrumBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
