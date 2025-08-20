import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';



@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ]
})

export class CustomValidatorsModule { 
  cpfValidator (): ValidatorFn{
    return(control: AbstractControl): ValidationErrors | null => {
      let cpf = control.value
      let rejected = validation (cpf)

      return rejected? {rejectedCPF : {value : control.value}} : null
    }

    function validation (cpf: string): boolean {
      cpf = cpf.replace(/[^\d]+/g, '')
  
      if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return true
  
      let sum = 0;
      for (let i = 0; i < 9; i++) {
          sum += parseInt(cpf.charAt(i)) * (10 - i);
      }
      let result = 11 - (sum % 11);
      let dv1 = result >= 10 ? 0 : result;
  
      if (parseInt(cpf.charAt(9)) !== dv1) return true
  
      sum = 0;
      for (let i = 0; i < 10; i++) {
          sum += parseInt(cpf.charAt(i)) * (11 - i);
      }
      result = 11 - (sum % 11);
      let dv2 = result >= 10 ? 0 : result;
  
      if(parseInt(cpf.charAt(10)) === dv2){
        return false
      }
      return true
    }
  }

  rgValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let rg = control.value
      let rejected = validation(rg)
      return rejected ? {rejectedRG: {value : control.value}} : null
    }

    function validation(rg: string): boolean {
      let regex = /^\d{2}\.\d{3}\.\d{3}-\d{1}$/
  
      if (regex.test(rg)) {
        return false;
      }else{
        return true
      }
    }
  }

  emailValidator(): ValidatorFn {
    return(control: AbstractControl): ValidationErrors | null => {
      let email = control.value
      let rejected: boolean = validation(email)

      return rejected ? {emailRejected : {value : email}} : null
    }

    function validation(email: string): boolean {
      let regex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if(regex.test(email))return false
      else return true
    }
  }

  phoneValidator(): ValidatorFn {
    return(control: AbstractControl): ValidationErrors | null => {
      let phone = control.value
      let rejected: boolean = validation(phone);
      return rejected ? {phoneRejected : {value : phone}} : null
    }
    
    function validation(phone: string): boolean {
      var regex = /^\(\d{2}\) \d \d{4}-\d{4}$/
      return regex.test(phone) ? false : true
    }
  }

  birthValidator(): ValidatorFn {
    return(control: AbstractControl): ValidationErrors | null => {
      let birth = control.value
      let rejected = validation(birth)
      return rejected ? {birthRejected : {value : birth}} : null
    }
    
    function validation(dateString: string): boolean{
      var regex = /^\d{2}\/\d{2}\/\d{4}$/

      if (!regex.test(dateString)) {
          return true
      }
    
      var parts = dateString.split("/");
      var day = parseInt(parts[0], 10);
      var month = parseInt(parts[1], 10);
      var year = parseInt(parts[2], 10);
    
      let current_date = new Date()
      let current_year = current_date.getFullYear()

      if (year < 1000 || year > current_year || month === 0 || month > 12) {
          return true;
      }
    
      var daysInMonth = new Date(year, month, 0).getDate()
      if (day < 1 || day > daysInMonth) {
          return true
      }

      return false
    }
  }
}
