import { Component, ViewChild } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd/modal';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { SerRoleServicService } from '../../services/ser-role-servic.service';
import { Role, User } from '../../pages/login/login.component';
import { SerLoginService } from '../../services/ser-login.service';
import { UsersComponent } from '../../pages/users/users.component';


@Component({
  selector: 'app-add-user-modal',
  templateUrl: './add-user-modal.component.html',
  styleUrl: './add-user-modal.component.css'
})
export class AddUserModalComponent {
  constructor(private modal: NzModalRef,private serv_role:SerRoleServicService,private serv_user:SerLoginService) {}
  isVisible = false;
  isOkLoading = false;
  buttonText = 'Choisissez un role';
  email:string='';
  mot_passe:string='';
  nom:string='';
  structure:string='';
  role:Role;
  new_user={email:'',mot_passe:'',nom:'',structure:'',role:{}};





  showModal(): void {
    this.isVisible = true;
  }

  //appel de composant fils
  @ViewChild(UsersComponent) childComponent: UsersComponent ;
  handleOk(): void {
    this.isOkLoading = true;
    setTimeout(() => {
      this.isVisible = false;
      this.isOkLoading = false;
    }, 3000);
    
    try {
      // Code pouvant provoquer une erreur
      this.CreateUser();
      this.childComponent.ngOnInit();
      alert("user add avec succées ");
      
    } catch (error) {
      alert("erreur !!!!!!");
    }









  }

  handleCancel(): void {
    this.isVisible = false;
    this.modal.destroy(); // Ferme la modal
  }
  
  //ajouter un user 
  liste_Role:Role[]=[];
  
  GetAlRole(){
    this.serv_role.GetAllRole().subscribe((data:any)=>{
      this.liste_Role=data;
      console.log("liste des roles =",this.liste_Role[0].libelle);
    })
  }


  //selectionner un role 
  selectOption(option: any): void {
    this.buttonText = option.libelle; // Met à jour le texte du bouton
    console.log("role=",option)
    this.role=option;
  }

  //crrer un new user

  CreateUser(){
    this.new_user.email=this.email;
    this.new_user.mot_passe=this.mot_passe;
    this.new_user.nom=this.nom;
    this.new_user.structure=this.structure;
    this.new_user.role=this.role;
    console.log("new User =",this.new_user);
    this.serv_user.AddUser(this.new_user,this.role.id).subscribe((data:any)=>{
      
      console.log("user add ok ");
    })

  }








}
