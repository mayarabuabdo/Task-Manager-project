import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StatusService {

constructor(private  http:HttpClient){}



get() :Observable<any>{
return  this.http.get('http://localhost:5158/api/Status/get');
}


}
