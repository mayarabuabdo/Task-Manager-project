import { Component, OnInit } from '@angular/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { ReactiveFormsModule, FormBuilder, Validators,FormGroup } from '@angular/forms';
import { status } from '../../models/status';
import { priority } from '../../models/priority';
import {PriortyService} from '../../services/priority-service';
import {StatusService} from '../../services/status-service';
import {TaskMangerService} from '../../services/task-manger-service';
import { TaskModel } from '../../models/task-model';
import { ActivatedRoute ,Router } from '@angular/router';

@Component({
  selector: 'app-new-task',
  imports: [ NgSelectModule,ReactiveFormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask implements OnInit{
  form!: FormGroup;
  status !: status[]
  priority !:priority[]
  taskModel!:TaskModel
  isEdit :boolean=false;
  taskId!:number;

constructor(private fb: FormBuilder, private statusService:StatusService,
   private priortyService:PriortyService, private taskMangerService:TaskMangerService ,
    private activatedRoute:ActivatedRoute, private router:Router ) {}

ngOnInit(): void {
   this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      statusId: [null, Validators.required],
      priorityId: [null, Validators.required],
      createdAt:["", Validators.required]

    });
    this.taskId=Number(this.activatedRoute.snapshot.paramMap.get('id'));
      
    this.getStatus();
    this.getPriorty();
    if(this.taskId){
      this.isEdit=true;
     this.taskMangerService.getById(this.taskId).subscribe({
      next:res=>{
        if(res.success){
          this.form.patchValue(res.data);
        
          console.log("resdata",res.data)
        }
        else{
          console.log("error")
        }
      },
      error:res=>{
        console.log("error");
      }
     });
    }
  
}

getStatus(){
  this.statusService.get().subscribe({
  next : result=>{
    if(result.success){
      this.status=result.data
    }
    else{
      console.log(result.error);
      
    }
  }
,
  error:data=>{
    console.log(data);
  }
    });
}

getPriorty(){
  this.priortyService.get().subscribe({
  next : result=>{
    if(result.success){
      this.priority=result.data
    }
    else{
      console.log(result.error);
      
    }
  },
  error:data=>{
    console.log(data);
  }

    });
}
onsubmit(){
 if(this.form.valid){
  this.taskModel=this.form.value
  this.taskModel.id=this.taskId
  if(!this.isEdit){
    
this.taskMangerService.create(this.taskModel).subscribe({
  next:data=>{
  this.router.navigate(['/parentTable'])
  }
  ,
  error:data=>{
    console.log("daat",data)
  }
});
  }
  else{
    this.taskMangerService.update(this.taskModel).subscribe({
       next:data=>{
    this.router.navigate(['/parentTable'])
  }
  ,
  error:data=>{
    console.log("daat",data)
  }
    })
  }

 }

}

}
