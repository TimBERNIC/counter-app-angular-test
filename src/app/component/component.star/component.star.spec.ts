import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentStar } from './component.star';

describe('ComponentStar', () => {
  let component: ComponentStar;
  let fixture: ComponentFixture<ComponentStar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentStar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentStar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
