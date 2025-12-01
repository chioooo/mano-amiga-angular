import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-recursos-page',
  templateUrl: './recursos-page.component.html',
  styleUrls: ['./recursos-page.component.css']
})
export class RecursosPageComponent implements OnInit {

  recursos: any[] = [];
  cargando = true;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargarRecursos();
  }

  cargarRecursos() {
    this.api.get('recursos_list.php').subscribe({
      next: (data: any) => {
        this.recursos = Array.isArray(data) ? data : [];
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar recursos:', err);
        this.cargando = false;
      }
    });
  }
}
