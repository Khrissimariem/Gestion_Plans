import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SerLoginService } from '../../services/ser-login.service';
export interface Role{
  id:number;
  libelle:String
}
export interface User{
  id:number;
  email:String;
  mot_passe:String;
  nom:String;
  structure:String;

}

@Component({
  selector: 'app-registre',
  templateUrl: './registre.component.html',
  styleUrl: './registre.component.css'
})
export class RegistreComponent {
  constructor(private _router:Router, private Serv:SerLoginService){}
  liste: Role[]=[];
  User1={email:'',mot_passe:'',nom:''};
  id_role=1;

  GetRoles(){
    this.Serv.GetAllRole().subscribe((liste_role:any)=>{
      this.liste=liste_role;
      
    })
    
  
    console.log(this.liste);
  
  }
  


  AjouterUser(){
    this.Serv.AddUser(this.User1,this.id_role).subscribe((user:any)=>{
      console.log("ajout avec succées ")

    })

  }






}
