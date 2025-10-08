import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../pages/login/login.component';

@Injectable({
  providedIn: 'root'
})
export class SerLoginService {

  constructor(private _http:HttpClient) { }

  public nom_shared:String='';
  public GetAllUser():Observable<any>{
    return this._http.get<any>("http://localhost:8080/user");
  }

  public GetAllRole():Observable<any>{
    return this._http.get<any>("http://localhost:8080/role");

  }

 public AddUser(user:any,id:any):Observable<any>{
     return this._http.post<void>("http://localhost:8080/user/"+id,user);
 }
 

 public DeleteUser(id:any):Observable<any>{
  
     return this._http.delete<void>("http://localhost:8080/user/"+id)
 }
   
 public UpdateUser(user:any):Observable<any>{
  return this._http.put<any>("http://localhost:8080/user",user)

 }
}
