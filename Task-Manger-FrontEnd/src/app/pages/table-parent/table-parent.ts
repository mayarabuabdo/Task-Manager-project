import { Component, OnInit } from '@angular/core';
import {SharedTable } from '../../Shared/shared-table/shared-table'
import {TaskMangerService} from '../../services/task-manger-service';
import { TaskQuery } from '../../models/task-query';
import {tableColumn} from '../../models/tableColumn'
import { AppActions } from '../../Shared/sharedModels/appActions';
import { PageEvent } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { TableActionEvent } from '../../Shared/sharedModels/TableActionEvent';
import { sortTable } from '../../models/sortTable';
import { signal } from '@angular/core';
import {ControllerServices} from '../../services/controller-services'


@Component({
  selector: 'app-table-parent',
  imports: [SharedTable],
  templateUrl: './table-parent.html',
  styleUrl: './table-parent.css',
})
export class TableParent implements OnInit{

  data = signal<any[]>([]);
  taskQuery:TaskQuery={
  pageNumber:1,
  pageSize:10
};
totalRecords = signal<number>(0);
 columns:tableColumn[]=[
 {
    key: 'title',
    label: 'Title',
    sortable: true,
    hidden: false,
    type:'text'
  },
  {
    key: 'id',
    label: 'id',
    sortable: false,
    hidden: true,
    type:'number'
  },
  {
    key:'createdAt',
    label:'Time',
    sortable:true,
    hidden:false,
    type:'date'
  }
,
{
    key:'description',
    label:'Description',
    sortable:false,
    hidden:false,
    type:"text"
  }
,
{
    key:'priority',
    label:'Priority',
    sortable:false,
    hidden:false,
    type:"text"
  },
  {
    key:'status',
    label:'status',
    sortable:false,
    hidden:false,
    type:"text"
  }
 ];

 actions:AppActions[]=['edit',"delete"]
 constructor(private taskMangerService :TaskMangerService , private router:Router , 
  private controllerServices :ControllerServices){};

  ngOnInit(): void {
    this.loadDataTable();
  }
   
  loadDataTable(){
    this.controllerServices.request("Task","get", {payload:this.taskQuery}).subscribe({
       next:res=>{
        console.log("this.taskQuery",this.taskQuery)
        this.data.set(res.data.items);
  this.totalRecords.set(res.data.totalRecords);
        console.log("this.totalRecords",this.totalRecords)
      },
      error:res=>{
        console.log("error while gettinh data")
      }
    })

  }
  
  onPageChaneg(pageEvent:PageEvent){
    this.taskQuery={
      pageNumber:pageEvent.pageIndex+1,
      pageSize:pageEvent.pageSize
    }
    console.log("pageEvent",pageEvent)
    this.loadDataTable();
  }

  onActionClick(tableActionEvent:TableActionEvent){
   if(tableActionEvent.action=="edit"){
    this.edit(tableActionEvent.row);
   }

   else if(tableActionEvent.action=="delete"){
    this.taskMangerService.delete(tableActionEvent.row.id).subscribe({
  next:res=>{
    this.loadDataTable();
    console.log (res)
  },
  error:res=>{
    console.log (res)
  }
})
   }
  }

edit(elemet:any){

this.router.navigate(['/editTaskInfo',elemet.id])
}

sortcolumn(sortEvent:sortTable ){
this.taskQuery.sortColumn=sortEvent.sortColumn
this.taskQuery.sortAscending=sortEvent.sortAscending
this.loadDataTable();
console.log("sortEvent",sortEvent)
}

}
