import { inputType } from "./inputType";
import {DatePicker} from "./datePickerConfiguration"
import {Dependancy}  from "./dependency"
import { Controller } from "./controller";
import { ControllerMethods } from "./controllersMethods";
export interface Option {
  options:any[]
  placeholder?: string
  multiple?:boolean
  searchable?:boolean
  controller?:Controller;
  method?:ControllerMethods;
  bindValue:any,
  bindLebal:string

}

export interface FormConfiguration {
  key: string;          
  label: string;        
  type: inputType;      
  required?: boolean;   
  value?: any;           
  option?: Option;
  order?:number
  min?:number
  max?:number
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  datePicker?:DatePicker;
  dependancy?:Dependancy
}