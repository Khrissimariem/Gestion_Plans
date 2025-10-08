import { HttpClient } from '@angular/common/http';
import { Component, Output } from '@angular/core';
import { Router } from '@angular/router';
import { SerLoginService } from '../../services/ser-login.service';
import { EventEmitter } from '@angular/core';
export interface Role{
  id:number;
  libelle:String
}
export interface User {
  id: number;
  email: string;
  nom: string;
  mot_passe: string;
  structure:string;
  role:Role
}
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  liste :User[]=[];
  verif_user:Boolean=true;
  user_selected:User;

  @Output() MessageEvent1= new EventEmitter<User>();
  constructor(private service_login:SerLoginService,private _router:Router){}
   
  getAllUser(){
    this.service_login.GetAllUser().subscribe((liste_user:any)=>{
      this.liste=liste_user;
    })
  }
  ngOnInit(){
    this.getAllUser();
  }
  sendMessage():void{
    this.MessageEvent1.emit(this.user_selected);
  }
  login() {
   
    console.log("liste des users ",this.liste);
    
    for (const user of this.liste){
      console.log(user);
      if((this.email== "mariem.khsi3@gamil.com") && (this.password=="123")){
        this.service_login.nom_shared=user.nom;
        this.user_selected=user;
        console.log("user selected",this.user_selected);
        this.sendMessage();
        this._router.navigate(['dash']);
         break;
      }else {
        this.verif_user=false;
       
        
        
        
      }
      console.log("la valeur de verification=",this.verif_user);
    }
    
  }
 
}
