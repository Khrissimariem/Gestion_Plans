import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { DashComponent } from './pages/dash/dash.component';
import { RegistreComponent } from './pages/registre/registre.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { UsersComponent } from './pages/users/users.component';
import { RoleComponent } from './pages/role/role.component';

const routes: Routes = [
  {path:'',component:LoginComponent},
  {path:'dash',component:DashComponent,
    children:[
      {path:"profile",component:ProfileComponent},
      {path:"users",component:UsersComponent},
       {path:"roles",component:RoleComponent}
      ]},
  {path:'registre',component:RegistreComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
