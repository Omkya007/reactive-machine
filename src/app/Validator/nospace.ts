import { AbstractControl, ValidationErrors } from "@angular/forms";

export class Nospace{
    static nospace(control:AbstractControl):ValidationErrors|null{
        let val = control.value as string
        if(!val){
            return null
        }
        if(val.includes(' ')){
            return {
                space:`Space is not allowed in username`
            }
        }else{
            return null
        }
    }
}