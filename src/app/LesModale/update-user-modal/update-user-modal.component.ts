import { Component, Inject } from '@angular/core';
import { NZ_MODAL_DATA, NzModalRef } from 'ng-zorro-antd/modal';
import { SerRoleServicService } from '../../services/ser-role-servic.service';
import { SerLoginService } from '../../services/ser-login.service';
import { Role, User } from '../../pages/login/login.component';

@Component({
  selector: 'app-update-user-modal',
  templateUrl: './update-user-modal.component.html',
  styleUrl: './update-user-modal.component.css'
})
export class UpdateUserModalComponent {
  isVisible = false;
  isOkLoading = false;
  buttonText:any;
  user1:any;
  role:Role;
 
 
  constructor(private modal: NzModalRef,private serv_role:SerRoleServicService,private serv_user:SerLoginService,@Inject(NZ_MODAL_DATA) private data: User) {}
  
  ngOnInit(): void {
    this.user1={id:this.data.id,email:this.data.email,mot_passe:this.data.mot_passe,nom:this.data.nom,structure:this.data.structure,role:this.data.role.libelle};
     
    this.buttonText = this.data.role.libelle;
    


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


showModal(): void {
    this.isVisible = true;
    
  }

  //appel de composant fils
 
  handleOk(): void {
    this.isOkLoading = true;
    setTimeout(() => {
      this.isVisible = false;
      this.isOkLoading = false;
    }, 3000);
    
    try {
      // Code pouvant provoquer une erreur
      this.updateUserr();
      
      alert("user add avec succées ");
      
    } catch (error) {
      alert("erreur !!!!!!");
    }









  }

  updateUserr(){
    this.user1.role=this.role;
    this.serv_user.UpdateUser(this.user1).subscribe(data=>{
     alert("user modifier avec succées ");
    })
  
  }







}
