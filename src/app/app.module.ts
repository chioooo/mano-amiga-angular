import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { RegisterPageComponent } from './pages/register-page/register-page.component';
import { InicioPageComponent } from './pages/inicio-page/inicio-page.component';
import { UsuariosPageComponent } from './pages/usuarios-page/usuarios-page.component';
import { RecursosPageComponent } from './pages/recursos-page/recursos-page.component';
import { SiniestrosPageComponent } from './pages/siniestros-page/siniestros-page.component';
import { PerfilPageComponent } from './pages/perfil-page/perfil-page.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    AppComponent,
    LoginPageComponent,
    RegisterPageComponent,
    InicioPageComponent,
    UsuariosPageComponent,
    RecursosPageComponent,
    SiniestrosPageComponent,
    PerfilPageComponent,
    MainLayoutComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
