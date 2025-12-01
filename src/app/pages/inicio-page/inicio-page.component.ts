import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-inicio-page',
  templateUrl: './inicio-page.component.html',
  styleUrls: ['./inicio-page.component.css']
})
export class InicioPageComponent implements OnInit {

  siniestros: any[] = [];
  user: any = JSON.parse(localStorage.getItem('user') || '{}');

  showModal = false;
  message = '';

  name = '';
  description = '';
  category = '';
  quantity = '';
  siniestroId: number | null = null;

  openDropdown: number | null = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargarPosts();
  }

  cargarPosts() {
    this.api.get('siniestros_list.php').subscribe({
      next: (res: any) => {
        this.siniestros = res;
      },
      error: () => {
        console.error('Error al cargar los siniestros');
      }
    });
  }

  toggleDropdown(id: number) {
    this.openDropdown = this.openDropdown === id ? null : id;
  }

  openModal(id: number) {
    this.showModal = true;
    this.siniestroId = id;
  }

  closeModal() {
    this.showModal = false;
  }

  unirseComoVoluntario(id: number) {
    const formData = new FormData();
    formData.append('usuario_id', this.user.id);
    formData.append('siniestro_id', id.toString());

    this.api.post('usuarios_update_voluntario.php', formData).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          alert('Te has unido como voluntario.');
          this.cargarPosts();
        } else {
          alert(res.message);
        }
      },
      error: () => alert('Error al conectar con el servidor.')
    });
  }

  registrarRecurso(event: Event) {
    event.preventDefault();

    const formData = new FormData();
    formData.append('name', this.name);
    formData.append('description', this.description);
    formData.append('category', this.category);
    formData.append('quantity', this.quantity);
    formData.append('siniestro_id', this.siniestroId?.toString() || '');
    formData.append('usuario_id', this.user.id);

    this.api.post('recursos_add.php', formData).subscribe({
      next: (res: any) => {
        this.message = res.message;

        if (res.status === 'success') {
          alert('Recurso registrado correctamente.');
          this.closeModal();
          this.cargarPosts();
        } else {
          alert(res.message || 'No se pudo registrar el recurso.');
        }
      },
      error: () => {
        this.message = 'Error de conexión con el servidor';
      }
    });
  }

  onOverlayClick(event: MouseEvent) {
    const element = event.target as HTMLElement | null;

    if (element?.classList.contains('modal-overlay')) {
      this.closeModal();
    }
  }
}
