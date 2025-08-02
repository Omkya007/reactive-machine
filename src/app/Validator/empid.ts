import { AbstractControl, ValidationErrors } from "@angular/forms";

export class empIdValid{
    static emp(control:AbstractControl):ValidationErrors|null{
        let val = control.value as string

        if(!val){
            return null
        }
        let reg =/^[A-Z]\d{3}$/
        let is =reg.test(val)

        if(is){
            return null
        }else{
           return{
             invalidId:`Emp id should start with Alphabet and have three numbers {E123}`
           }
        }
    }
}