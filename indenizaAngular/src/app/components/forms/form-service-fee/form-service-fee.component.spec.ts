import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormServiceFeeComponent } from './form-service-fee.component';

describe('FormServiceFeeComponent', () => {
  let component: FormServiceFeeComponent;
  let fixture: ComponentFixture<FormServiceFeeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormServiceFeeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FormServiceFeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
