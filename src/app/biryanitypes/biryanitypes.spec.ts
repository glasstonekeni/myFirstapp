import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Biryanitypes } from './biryanitypes';

describe('Biryanitypes', () => {
  let component: Biryanitypes;
  let fixture: ComponentFixture<Biryanitypes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Biryanitypes],
    }).compileComponents();

    fixture = TestBed.createComponent(Biryanitypes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
