import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TaskModel } from '../models/task-model';
import {TaskQuery} from '../models/task-query';
@Injectable({
  providedIn: 'root',
})
export class TaskMangerService {

constructor(private  http:HttpClient){}

create(taskModle:TaskModel) :Observable<any>{
return  this.http.post('http://localhost:5158/api/Task/create',taskModle);
}

update(taskModle:TaskModel) :Observable<any>{
return  this.http.put('http://localhost:5158/api/Task/update',taskModle);
}

get(taskQuery:TaskQuery) :Observable<any>{
return  this.http.post('http://localhost:5158/api/Task/get',taskQuery);
}

delete(taskId:number) :Observable<any>{
return  this.http.delete(`http://localhost:5158/api/Task/delete/?taskId=${taskId}`);
}

getById(taskId:number) :Observable<any>{
return  this.http.get(`http://localhost:5158/api/Task/getbyId/?taskId=${taskId}`);
}
}
