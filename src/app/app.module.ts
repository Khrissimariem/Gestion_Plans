import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/login/login.component';
import { DashComponent } from './pages/dash/dash.component';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule, provideHttpClient } from '@angular/common/http';
import { NavBarComponent } from './Layout/nav-bar/nav-bar.component';
import { SideBarComponent } from './Layout/side-bar/side-bar.component';
import { FooterComponent } from './Layout/footer/footer.component';
import { RegistreComponent } from './pages/registre/registre.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { RoleComponent } from './pages/role/role.component';
import { UsersComponent } from './pages/users/users.component';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { en_US } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { AddUserModalComponent } from './LesModale/add-user-modal/add-user-modal.component';
import { UpdateUserModalComponent } from './LesModale/update-user-modal/update-user-modal.component';
import { DeleteUserModalComponent } from './LesModale/delete-user-modal/delete-user-modal.component';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';

registerLocaleData(en);



@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashComponent,
    NavBarComponent,
    SideBarComponent,
    FooterComponent,
    RegistreComponent,
    ProfileComponent,
    RoleComponent,
    UsersComponent,
    AddUserModalComponent,
    UpdateUserModalComponent,
    DeleteUserModalComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    PaginationModule.forRoot(),
    MatInputModule,
    MatFormFieldModule,
    NzModalModule ,
    NzButtonModule,
    NzModalModule,
    NzTableModule,
    NzIconModule ,
    NzInputModule,
    NzToolTipModule,
    NzDropDownModule

    
    
   
    
  ],
  providers: [
    provideClientHydration(),
    { provide: NZ_I18N, useValue: en_US },
    provideAnimationsAsync(),
    provideHttpClient(),
    
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
