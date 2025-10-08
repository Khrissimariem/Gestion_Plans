import { Component } from '@angular/core';
import { SerLoginService } from '../../services/ser-login.service';

@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.css'
})
export class SideBarComponent {
  constructor(private serviceLogin:SerLoginService){}
  public nom:any='';

  ngOnInit(): void {
   this.nom=this.serviceLogin.nom_shared;
   console.log("dash=",this.nom) ;
  }

}
