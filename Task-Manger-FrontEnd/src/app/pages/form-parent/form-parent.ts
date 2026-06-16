import { Component } from '@angular/core';
import {SharedForm} from '../../Shared/shared-form/shared-form'
import {FormConfiguration} from '../../Shared/sharedModels/formConfiguration'

@Component({
  selector: 'app-form-parent',
  imports: [SharedForm ],
  templateUrl: './form-parent.html',
  styleUrl: './form-parent.css',
})
export class FormParent {
formtitle:string="mayar"
fields:FormConfiguration[]=[
  {
  key: "userName",         
  label: 'UserName',     
  type: 'text',     
  required: true,   
  order:1
  },
  {
  key: "Password",         
  label: 'Password',     
  type: 'password',     
  required: true,   
  order:2
  },
  {
  key: "age",         
  label: 'age',     
  type: 'number',     
  required: true,   
  order:3,
  min:0,
  max:100
  },

  {
  key: "date",         
  label: 'date',     
  type: 'date',     
  required: false,   
  order:5,
  },
  {
  key: "select",         
  label: 'select',     
  type: 'select',     
  required: true,   
  order:6,
option:{
  options:[
    {name:"mayar",id:1,age:25},
    {name:"ahmed",id:2,age:30}
  ]
  ,
  multiple:true,
  placeholder:"user",
  searchable:true,
  bindValue:"id",
  bindLebal:"name"
}
  },
   {
  key: "email",         
  label: 'email',     
  type: 'email',     
  required: true,   
  order:7,
  },

]


printValues(form:any){
console.log("form",form)
}
}
