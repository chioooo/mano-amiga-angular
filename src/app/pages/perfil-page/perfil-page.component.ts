import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {ApiService} from "../../services/api.service";

@Component({
  selector: 'app-perfil-page',
  templateUrl: './perfil-page.component.html',
  styleUrls: ['./perfil-page.component.css']
})
export class PerfilPageComponent implements OnInit {

  user: any = JSON.parse(localStorage.getItem('user') || '{}');
  usuario: any = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.verPerfil();
  }

  verPerfil() {
    this.api.get(`usuarios_get.php?id=${this.user.id}`)
      .subscribe({
        next: (data) => {
          this.usuario = data;
        },
        error: (err) => {
          console.error('Error al obtener el perfil:', err);
        }
      });
  }
}
