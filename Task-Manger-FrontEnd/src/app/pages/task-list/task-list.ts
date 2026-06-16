import { Component, OnInit, viewChild } from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import {TaskMangerService} from '../../services/task-manger-service';
import { TaskQuery } from '../../models/task-query';
import { CommonModule } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import {MatPaginatorModule} from '@angular/material/paginator';
import {ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { Router } from '@angular/router';
@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [MatTableModule,CommonModule,MatPaginatorModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit{
constructor(private taskMangerService:TaskMangerService,private router:Router ){};

@ViewChild(MatPaginator) paginator!: MatPaginator;

dataSource = new MatTableDataSource<any>([]);
pageSize:number=10;
pagenumber:number=1;
rowsNumber!:number
taskQuery:TaskQuery={
  pageNumber:1,
  pageSize:10
};
columns: string[] = ["title", "createdAt", "description", "priority", "status","actions"];;


ngOnInit(): void {
this.get();
}

ngAfterViewInit() {
  this.dataSource.paginator = this.paginator;
  this.paginator.page.subscribe(event=>{
 this.taskQuery.pageSize = event.pageSize;
  this.taskQuery.pageNumber = event.pageIndex+1 ;

  });
}

get(){
    this.taskMangerService.get(this.taskQuery).subscribe({
   next:result=>{
     if(result.success){
      this.dataSource.data=result.data
       this.rowsNumber=this.dataSource.data.length
      console.log("data",result)
     }
     else{
      console.log(result)
     }
   }
   ,
   error:(err)=>{
    console.log("error");
   }



  });
}
delete(task:any){
this.taskMangerService.delete(task.id).subscribe({
  next:res=>{
    this.get();
    console.log (res)
  },
  error:res=>{
    console.log (res)
  }
})
}

edit(elemet:any){
this.router.navigate(['/editTask',elemet.id])
}
}
