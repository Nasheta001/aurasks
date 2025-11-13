import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpSolution } from './erp-solution';

describe('ErpSolution', () => {
  let component: ErpSolution;
  let fixture: ComponentFixture<ErpSolution>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ErpSolution]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ErpSolution);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
