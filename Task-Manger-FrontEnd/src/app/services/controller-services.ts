import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Controller} from '../Shared/sharedModels/controller'
import { ControllerMethods } from '../Shared/sharedModels/controllersMethods';
import { HttpMethod } from '../Shared/sharedModels/httpMethod';
import { Observable } from 'rxjs';
interface resuestedData{
  payload?:any,
  params?:any
}
@Injectable({
  providedIn: 'root',
})


export class ControllerServices {

  private baseUrl = 'http://localhost:5158/api';
  constructor(private http: HttpClient) {}

  request(controller:Controller,method:ControllerMethods,resuestedData:resuestedData):Observable<any>{

   const url = `${this.baseUrl}/${controller}/${method}`;

    switch (method) {

  case 'get':
    return this.http.post(url, resuestedData?.payload);

  case 'delete':
    return this.http.delete(url, { params: resuestedData?.params });

case 'create':
  return this.http.post(url, resuestedData?.payload, {
    headers: { 'Content-Type': 'application/json' }
  });

case 'update':
  return this.http.put(url, resuestedData?.payload, {
    headers: { 'Content-Type': 'application/json' }
  });
   
  case 'getById':
    return this.http.get(url, { params: resuestedData?.params });

  default:
    throw new Error('Invalid HTTP method');
}

  }
}
