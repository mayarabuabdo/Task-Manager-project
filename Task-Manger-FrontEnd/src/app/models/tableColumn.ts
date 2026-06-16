import { columType } from "./columType"

export interface tableColumn {
 key :string 
 label:string
 sortable:boolean
 hidden:boolean
 type:columType
 
}