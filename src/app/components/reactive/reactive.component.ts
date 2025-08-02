import { state } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { countries } from 'src/app/const/country';
import { relationshipOptions } from 'src/app/const/dependent';
import { CustomRegex } from 'src/app/const/regex';
import { empIdValid } from 'src/app/Validator/empid';
import { Nospace } from 'src/app/Validator/nospace';

@Component({
  selector: 'app-reactive',
  templateUrl: './reactive.component.html',
  styleUrls: ['./reactive.component.scss']
})
export class ReactiveComponent implements OnInit {


  signUp!:FormGroup
  gendersArr:string[]=["male","female","others"]
  countryArr =countries;
  relArr=relationshipOptions
  citiArr=countries
  constructor() { }

  ngOnInit(): void {
    this.createSign()
    this.isCurrent()
    this.patch()
    this.ispass()

     this.f['confirmpass'].valueChanges.subscribe(val=>{
      let pass = this.f['password'].value
      if(val ===pass){
        this.f['confirmpass'].setErrors(null)
      }else{
        this.f['confirmpass'].setErrors({
          passmiss:`Password and confirmpass word are not same`
        })
      }
     })
  }

  createSign(){
    this.signUp=new FormGroup({
      username:new FormControl(null,[Validators.required,Validators.pattern(CustomRegex.username),
        Validators.maxLength(8),
        Validators.minLength(5),
        Nospace.nospace
      ]),
      email:new FormControl(null,[Validators.required,Validators.pattern(CustomRegex.email)]),
      empId:new FormControl("E123",[Validators.required,empIdValid.emp]),
      gender:new FormControl(null,[Validators.required]),
      skills:new FormArray([
        new FormControl(null,[Validators.required])
      ]),
      current:new FormGroup({
        country:new FormControl(null,[Validators.required]),
        state:new FormControl(null,[Validators.required]),
        city:new FormControl(null,[Validators.required]),
        zipcode:new FormControl(null,[Validators.required])
      }),
      permanent:new FormGroup({
         country:new FormControl(null,[Validators.required]),
        state:new FormControl(null,[Validators.required]),
        city:new FormControl(null,[Validators.required]),
        zipcode:new FormControl(null,[Validators.required])
      }),
      iAddsame:new FormControl({
        value:null,disabled:true
      }),
      dependent:new FormArray([
        new FormGroup({
          fullname:new FormControl(null,[Validators.required]),
          relationship:new FormControl(null,[Validators.required]),
          citizenship:new FormControl(null,[Validators.required]),
          istravelling:new FormControl(null,[Validators.required])
        })
      ]),
      password:new FormControl(null,[Validators.required,Validators.pattern(CustomRegex.password)]),
      confirmpass:new FormControl(null)
    })
  }

  patch(){
    this.f['iAddsame'].valueChanges.subscribe(res=>{
      if(res){
        let current = this.f['current'].value
        this.f['permanent'].patchValue(current)
         this.f['permanent'].disable()
      }else{
         this.f['permanent'].reset()
          this.f['permanent'].enable()
      }
    })
  }


  isCurrent(){
    this.f['current'].valueChanges
      .subscribe({
        next:data=>{
          if(this.f['current'].valid){
            this.f['iAddsame'].enable()
          }else{
            this.f['iAddsame'].disable()
            this.f['iAddsame'].reset()
          }
        }
      })
  }

  ispass(){
    this.f['password'].valueChanges.subscribe(val=>{
      if(this.f['password'].valid){
        this.f['confirmpass'].enable()
      }else{
         this.f['confirmpass'].disable()
          this.f['confirmpass'].reset()
      }
    })
  }

  
  onSign() {
    this.signUp.value
}
 get f(){
   return this.signUp.controls
  }

  get skillsArr(){
    return this.f['skills'] as FormArray
  }

   get dependentArr(){
    return this.f['dependent'] as FormArray
  }

  onAdd(){
  if(this.skillsArr.valid){
    let fControl = new FormControl(null,[Validators.required])
    this.skillsArr.push(fControl)
  }
  }
  onRemove(i:number){
    this.skillsArr.removeAt(i)
  }

  onRemoved(i:number){
    this.dependentArr.removeAt(i)
  }

  onAddDepend(){
    if(this.dependentArr.valid){
      
      let foControl =new FormGroup({
        fullname:new FormControl(null,[Validators.required]),
          relationship:new FormControl(null,[Validators.required]),
          citizenship:new FormControl(null,[Validators.required]),
          istravelling:new FormControl(null,[Validators.required])
      })
      this.dependentArr.push(foControl)
    }
    
  }


}
