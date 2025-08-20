import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CustomValidatorsModule } from '../../../modules/custom-validators/custom-validators.module';
import { CommonModule } from '@angular/common';
import { CustomFormatterModule } from '../../../modules/custom-formatter/custom-formatter.module';

@Component({
  selector: 'app-form-client-data',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    CustomValidatorsModule,
    CustomFormatterModule,
  ],
  templateUrl: './form-client-data.component.html',
  styleUrl: './form-client-data.component.scss'
})

export class FormClientDataComponent {

  controlService = inject(FormBuilder)
  validator = inject(CustomValidatorsModule)
  formatter = inject(CustomFormatterModule)

  clientDataForm  = this.controlService.group({
    cpf: ['', [this.validator.cpfValidator(), Validators.required]],
    rg: ['', [this.validator.rgValidator()]],
    email: ['', [this.validator.emailValidator(), Validators.required]],
    firstName: ['', [Validators.required]],
    lastName: [''],
    mainPhone: ['', [this.validator.phoneValidator(), Validators.required]],
    secPhone: ['', [Validators.required]],
    birth: ['', [this.validator.birthValidator(), Validators.required]],
    mothersName: ['', [Validators.required]],
  });

  cpf() {
    let input = this.clientDataForm.value.cpf
    let formatted = this.formatter.cpfFormatter(input || '')
    let output = this.clientDataForm.controls.cpf.setValue(formatted)
  }

  rg() {
    let input = this.clientDataForm.value.rg
    let formatted = this.formatter.rgFormatter(input || '')
    let output = this.clientDataForm.controls.rg.setValue(formatted)
  }

  firstName() {
    let input = this.clientDataForm.value.firstName
    let formatted = this.formatter.firstNameFormatter(input || '')
    let output = this.clientDataForm.controls.firstName.setValue(formatted)
  }

  firstNameBlur() {
    let input = this.clientDataForm.value.firstName
    let formatted = this.formatter.nameOnBlur(input || '')
    let output = this.clientDataForm.controls.firstName.setValue(formatted)
  }

  lastName() {
    let input = this.clientDataForm.value.lastName
    let formatted = this.formatter.lastNameFormatter(input || '')
    let output = this.clientDataForm.controls.lastName.setValue(formatted)
  }

  lastNameblur() {
    let input = this.clientDataForm.value.lastName
    let formatted = this.formatter.nameOnBlur(input || '')
    let output = this.clientDataForm.controls.lastName.setValue(formatted)
  }

  mainPhone(event: any) {
    let input = this.clientDataForm.value.mainPhone
    let formatted = this.formatter.phoneFormatter(event, input || '')
    let output = this.clientDataForm.controls.mainPhone.setValue(formatted)
  }

  secondaryPhone() {
    let input = this.clientDataForm.value.secPhone
    let formatted = this.formatter.SecondaryPhoneFormatter(input || '')
    let output = this.clientDataForm.controls.secPhone.setValue(formatted)
  }

  birth(event: any) {
    let input = this.clientDataForm.value.birth
    let formatted = this.formatter.birthFormatter(event, input || '')
    let output = this.clientDataForm.controls.birth.setValue(formatted)
  }
  
  mothersName() {
    let input = this.clientDataForm.value.mothersName
    let formatted = this.formatter.lastNameFormatter(input || '')
    let output = this.clientDataForm.controls.mothersName.setValue(formatted)
  }

  mothersNameBlur() {
    let input = this.clientDataForm.value.mothersName
    let formatted = this.formatter.nameOnBlur(input || '')
    let output = this.clientDataForm.controls.mothersName.setValue(formatted)
  }

  isDisabled() {
    let control = this.clientDataForm.controls

    let con1 = control.email.valid
    let con2 = control.mainPhone.valid
    let con3 = control.secPhone.valid
    let haveContact = (con1||con2||con3)
    let cpf = control.cpf.valid
    let name = control.firstName.valid
    let birth = control.birth.valid
    let mother = control.mothersName.valid

    return !(cpf && birth && mother && haveContact && name)
  }

  onSubmit(){
    console.log(this.clientDataForm.value.email)

    let um = true
    let dois = true
    let tres = true

    let result = um&&dois&&tres

    console.log(result)
  }
}
