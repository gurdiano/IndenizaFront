import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormClientAddressComponent } from './form-client-address.component';

describe('FormClientAddressComponent', () => {
  let component: FormClientAddressComponent;
  let fixture: ComponentFixture<FormClientAddressComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormClientAddressComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FormClientAddressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
