import { Component, Inject } from '@angular/core';
import { NZ_MODAL_DATA, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { User } from '../../pages/login/login.component';
import { SerLoginService } from '../../services/ser-login.service';

@Component({
  selector: 'app-delete-user-modal',
  templateUrl: './delete-user-modal.component.html',
  styleUrl: './delete-user-modal.component.css'
})
export class DeleteUserModalComponent {

  confirmModal?: NzModalRef; // For testing by now
   user:User;
  constructor(private modal: NzModalService,@Inject(NZ_MODAL_DATA) private data: User,private logServ:SerLoginService){this.user=data} 

  showConfirm(): void {
    console.log("data=",this.user);
    this.confirmModal = this.modal.confirm({
      nzTitle: 'Alert?',
      nzContent: 'Etes-Vous Sur de vouloir supprimer utilisateur'+"   "+this.data.nom,
      nzOnOk: () =>
        new Promise((resolve, reject) => {
          setTimeout(Math.random() > 0.5 ? resolve : reject, 1000);
          //suprimer le user 
          this.supp_user(this.data.id);
        }).catch(() => console.log('Oops errors!'))
    });

   

  }   

   supp_user(id:any){
    this.logServ.DeleteUser(id).subscribe((data:any)=>{

    })
   }


  showAnnuler():void{
    console.log("data=",this.user);
    this.modal.closeAll();
  }


}
