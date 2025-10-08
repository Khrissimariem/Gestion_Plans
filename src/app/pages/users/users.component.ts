import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { SerLoginService } from '../../services/ser-login.service';
import { PageChangedEvent } from "ngx-bootstrap/pagination";
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { NzModalService } from 'ng-zorro-antd/modal';
import { AddUserModalComponent } from '../../LesModale/add-user-modal/add-user-modal.component';
import { DeleteUserModalComponent } from '../../LesModale/delete-user-modal/delete-user-modal.component';
import { UpdateUserModalComponent } from '../../LesModale/update-user-modal/update-user-modal.component';
export interface Role{
  id:number;
  libelle:String
}
export interface User {
  id: number;
  email: string;
  nom: String;
  mot_passe: String;
  structure:String;
  role:Role
}
@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
 liste_user:User[];
 nb:number;
dataSource:any;
constructor(private ser_login:SerLoginService ,private cd: ChangeDetectorRef,private modal: NzModalService){}
 // liste des users 
GetAllUsers(){
  this.ser_login.GetAllUser().subscribe((data:any)=>{
    this.liste_user=data;
    this.updatePagedItems();
    this.nb=this.liste_user.length;
   


  })
}


// inialisation dees valeurs 

ngOnInit(){
    this.GetAllUsers();
    this.currentPage = 1;
    
  


}
//Pagination 
updatePagedItems(): void {
  const startItem = (this.currentPage - 1) * this.itemsPerPage;
  const endItem = this.currentPage * this.itemsPerPage;
  this.pagedItems = this.liste_user.slice(startItem, endItem); // Récupérer les éléments pour la page
}

  pagedItems :any= [];
   
  itemsPerPage = 5;
  currentPage = 1;
 
pageChanged(event: PageChangedEvent): void {
  
  this.currentPage = event.page; // Mettre à jour la page courante
  this.updatePagedItems(); 
  this.cd.detectChanges();
}

 // Filetr Pages
applyFilter(event: Event) {
  this.dataSource = new MatTableDataSource(this.liste_user);
  console.log(this.dataSource);
  const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource.filter = filterValue.trim().toLowerCase();
}


//appeler les modal 

//         1/ ajouter un user
showModalAdd(): void {
  this.modal.create({
    nzTitle: '<b>Ajouter Un Utilisateur</b>',
     
    nzContent: AddUserModalComponent,
    nzFooter: null, // Utilise le footer défini dans le composant modal
    nzWidth: 500// Optionnel : personnalise la largeur
  });
}


//         2/ modifier  un user
showModalUpdate(user:User): void {
  this.modal.create({
    nzTitle: '<b>Update Un Utilisateur</b>',
    
    nzData: user,
    nzContent: UpdateUserModalComponent,
    nzFooter: null, // Utilise le footer défini dans le composant modal
    nzWidth: 500// Optionnel : personnalise la largeur
  });
}
//         3/ supprimer  un user
showModalDelete(user:User): void {
  this.modal.create({
    nzTitle: '<b>Delete Un Utilisateur</b>',
    nzData: user,
    nzContent: DeleteUserModalComponent,
    nzFooter: null, // Utilise le footer défini dans le composant modal
    nzWidth: 600 // Optionnel : personnalise la largeur
    
  });
  console.log(user);
}








}