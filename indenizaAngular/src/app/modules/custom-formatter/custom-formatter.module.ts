import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';



@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ]
})

export class CustomFormatterModule { 
  cpfFormatter (cpf_input: string) {
    let cpf_formatted = cpf_input?.replace(/\D/g, '');

    if (cpf_formatted){
      if (cpf_formatted?.length > 3) {
        cpf_formatted = cpf_formatted.replace(/(\d{3})(\d)/, '$1.$2');
      }
      if (cpf_formatted.length > 6) {
          cpf_formatted = cpf_formatted.replace(/(\d{3})(\d)/, '$1.$2');
      }
  
      if (cpf_formatted.length > 9) {
          cpf_formatted = cpf_formatted.replace(/(\d{3})(\d)/, '$1-$2');
      }
    }
    cpf_formatted = cpf_formatted?.substring(0, 14);

    return cpf_formatted
  }

  rgFormatter(value: string) {
    let regex_p1 = /\./
    let regex_p2 =/(?:\.[^.]*){2}/

    if(value){
      if(value.length > 2 && !regex_p1.test(value)){
        value = value.replace(/(\w{2})(\w)/, '$1.$2')
      }

      if(value.length > 5 && !regex_p2.test(value)) {
          value = value.replace(/(\w{3})(\w)/, '$1.$2')
      }

      if(value.length > 9) {
          value = value.replace(/(\w{3})(\w)/, '$1-$2')
      }
    }
    value = value?.substring(0, 12)

    return value
  }

  firstNameFormatter(name: string): string {
    name = name?.substring(0,12)
    return name.replace(/[^\p{L}]/gu, '')
  }

  lastNameFormatter(name: string): string {
    name.substring(0,24)
    return name.replace(/[^\p{L}\s]/gu, '')
  }

  nameOnBlur(caracters: string): string {
    if(caracters)if(caracters.length > 0){
      caracters = this.capitalizeWords(caracters)
      return caracters
    } 
    return ''
  }

  private capitalizeWords(str: string): string {
    return str.toLowerCase().replace(/(^|\s)\S/g, function(firstLetter) {
      return firstLetter.toUpperCase();
    });
  }

  phoneFormatter(event: InputEvent, number: string): string {
    let digits = number.replace(/\D/g, '')
    let formattedNumber = ''

    let fn = ''
    let sn = ''
    let tn = ''
    let ln = ''

    if(event.inputType === 'deleteContentBackward'){
      return number
    }else{
      if(digits.length > 0)fn = `(${digits.substring(0, 2)})`
      if(digits.length > 2)sn = ` ${digits.substring(2, 3)} `
      if(digits.length > 3)tn = `${digits.substring(3, 7)}`
      if(digits.length > 7)ln = `-${digits.substring(7, 11)}`
    }
    
    formattedNumber = fn+sn+tn+ln

    return formattedNumber
  }

  SecondaryPhoneFormatter(phone: string): string {
    phone = phone.replace(/\D/g, '')
    
    if (phone.length === 11) {
        return phone.replace(/(\d{2})(\d)(\d{4})(\d{4})/, '($1) $2 $3-$4')
    } else if (phone.length === 10) {
        return phone.replace(/(\d{2})(\d{4})(\d{4})/, '($1)  $2-$3')
    } else {
        return phone;
    }
  }

  birthFormatter(event: InputEvent, birth: string): string {
    if(event.inputType === 'deleteContentBackward')return birth
    birth = birth.replace(/[^\d/]/g, '')
    if(birth.length === 2 || birth.length === 5) birth += '/'
 
    return birth
  }
}
