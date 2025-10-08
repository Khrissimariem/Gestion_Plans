import { Component } from '@angular/core';
import * as $ from 'jquery';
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
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  user_selected!:User;
   
  message_recue(msg:User):void{
    this.user_selected=msg;
    console.log("resultat depuis le fils ",this.user_selected);
  }
ngOnInit(){
  console.log("resultat",this.user_selected);
  
}














}
