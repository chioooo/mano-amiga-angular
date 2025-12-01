import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginPageComponent } from './pages/login-page/login-page.component';
import { RegisterPageComponent } from './pages/register-page/register-page.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { InicioPageComponent } from './pages/inicio-page/inicio-page.component';
import { UsuariosPageComponent } from './pages/usuarios-page/usuarios-page.component';
import { RecursosPageComponent } from './pages/recursos-page/recursos-page.component';
import { SiniestrosPageComponent } from './pages/siniestros-page/siniestros-page.component';
import { PerfilPageComponent } from './pages/perfil-page/perfil-page.component';

import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginPageComponent },
  { path: 'register', component: RegisterPageComponent },

  {
    path: 'app',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', component: InicioPageComponent },
      { path: 'usuarios', component: UsuariosPageComponent },
      { path: 'recursos', component: RecursosPageComponent },
      { path: 'siniestros', component: SiniestrosPageComponent },
      { path: 'perfil', component: PerfilPageComponent },
    ]
  },

  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
