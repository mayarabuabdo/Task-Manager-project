import { Component, OnInit, ViewChild } from '@angular/core';
import {SharedForm} from '../../Shared/shared-form/shared-form'
import { FormConfiguration } from '../../Shared/sharedModels/formConfiguration';
import { TaskModel } from '../../models/task-model';
import { FormGroup } from '@angular/forms';
import { ControllerServices } from '../../services/controller-services';
import { ActivatedRoute ,Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-new-task2',
  imports: [ SharedForm,CommonModule],
  templateUrl: './new-task2.html',
  styleUrl: './new-task2.css',
})
export class NewTask2 implements OnInit {
  taskModel!:TaskModel
form:FormConfiguration[]=[
  {
    label:"title",
    key:"title",
    type:'text',
    required:true
  },
    {
    label:"description",
    key:"description",
    type:'text',
    required:false
  },
   {
    label:"status",
    key:"statusId",
    type:'select',
    required:true,
    option:{
      options:[],
      controller:"Status",
      method:"get",
      bindValue:"id",
      bindLebal:"name"
    }
  },


   {
    label:"Priority",
    key:"priorityId",
    type:'select',
    required:true,
    option:{
      options:[],
      controller:'Priorty',
      method:"get",
      bindValue:"id",
      bindLebal:"name"
    }
  },
  {
    label:"Date",
    key:"createdAt",
    type:'date',
    required:true,
   datePicker:{
    minDate:new Date(new Date().setHours(0, 0, 0, 0))
   }
  },
]
isEdit:boolean=false;
taskId!:number
taskInfoEdit!:TaskModel
formGroup!: FormGroup;
@ViewChild(SharedForm) sharedForm!: SharedForm;

constructor(private CS:ControllerServices ,private cdr: ChangeDetectorRef, private activatedRoute:ActivatedRoute ,private router:Router ){}
 
  ngOnInit(): void {
    this.taskId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    console.log("this.taskId",this.taskId)
    if (this.taskId) {
      this.isEdit = true;
      this.getTaskById();
    }
  }


fromValueChange(form: FormGroup) {
  this.formGroup = form;
 this.taskModel = this.formGroup?.getRawValue() as TaskModel;
 console.log(" this.formGroup", this.formGroup)
}

getTaskById() {
  this.CS.request('Task', 'getById', {
    params: { taskId: this.taskId }
  }).subscribe({
    next: res => {
       this.taskInfoEdit = res.data;
       this.cdr.detectChanges();
      console.log('this.taskInfoEdit');

     

    }
  });
}

onSubmit() {
 
  const payload = this.formGroup?.getRawValue();

  if (!this.isEdit) {
    this.CS.request('Task', 'create', { payload }).subscribe({
      next: res => {
        console.log("successfully created");
        this.router.navigate(['/parentTable']);
      },
      error: err => console.log("error while creating", err)
    });
  } else {
    this.CS.request('Task', 'update', { payload }).subscribe({
      next: res => {
        console.log("successfully updated");
        this.router.navigate(['/parentTable']);
      },
      error: err => console.log("error while updating", err)
    });
  }
}

}