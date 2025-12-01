import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-siniestros-page',
  templateUrl: './siniestros-page.component.html',
  styleUrls: ['./siniestros-page.component.css']
})
export class SiniestrosPageComponent implements OnInit {

  siniestros: any[] = [];
  showModal = false;
  showDeleteModal = false;

  isEditing = false;
  editingId: number | null = null;

  locationValue = '';
  level = '';
  dateTime = '';
  resources = '';
  active = '';

  message = '';

  selectedSiniestroId: number | null = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargarSiniestros();
  }

  cargarSiniestros() {
    this.api.get('siniestros_list.php').subscribe({
      next: (res: any) => {
        this.siniestros = Array.isArray(res) ? res : [];
      },
      error: (err) => {
        console.error('Error al cargar siniestros:', err);
      }
    });
  }

  limpiarFormulario() {
    this.locationValue = '';
    this.level = '';
    this.dateTime = '';
    this.resources = '';
    this.active = '';
  }

  guardarSiniestro() {
    if (this.isEditing) {
      this.editarSiniestro();
    } else {
      this.registrarSiniestro();
    }
  }

  registrarSiniestro() {
    const formData = new FormData();
    formData.append('location', this.locationValue);
    formData.append('level', this.level);
    formData.append('date_time', this.dateTime);
    formData.append('resources', this.resources);
    formData.append('active', this.active);

    this.api.post('siniestros_add.php', formData).subscribe({
      next: (respuesta: any) => {
        this.message = respuesta.message;
        if (respuesta.status === 'success') {
          alert('Siniestro registrado correctamente.');
          this.closeModal();
          this.cargarSiniestros();
        } else {
          alert(respuesta.message || 'No se pudo registrar el siniestro.');
        }
      },
      error: (err) => {
        this.message = 'Error de conexión con el servidor';
        console.error(err);
      }
    });
  }

  editarSiniestro() {
    const formData = new FormData();
    formData.append('id', (this.editingId ?? '').toString());
    formData.append('location', this.locationValue);
    formData.append('level', this.level);
    formData.append('date_time', this.dateTime);
    formData.append('resources', this.resources);
    formData.append('active', this.active);

    this.api.post('siniestros_update.php', formData).subscribe({
      next: (respuesta: any) => {
        if (respuesta.status === 'success') {
          alert('Siniestro actualizado correctamente.');
          this.closeModal();
          this.cargarSiniestros();
        } else {
          alert(respuesta.message || 'No se pudo actualizar el siniestro.');
        }
      },
      error: (err) => {
        console.error('Error al editar siniestro:', err);
      }
    });
  }

  eliminarSiniestro() {
    const formData = new FormData();
    formData.append('id', (this.selectedSiniestroId ?? '').toString());

    this.api.post('siniestros_delete.php', formData).subscribe({
      next: (respuesta: any) => {
        if (respuesta.status === 'success') {
          this.cargarSiniestros();
          this.closeDeleteModal();
        } else {
          alert(respuesta.message || 'No se pudo eliminar el siniestro.');
        }
      },
      error: (err) => {
        console.error('Error al eliminar siniestro:', err);
      }
    });
  }

  openModal(siniestro: any = null) {
    if (siniestro) {
      this.isEditing = true;
      this.editingId = siniestro.id;
      this.locationValue = siniestro.location ?? '';
      this.level = siniestro.level ?? '';
      this.dateTime = siniestro.date_time ?? '';
      this.resources = siniestro.resources ?? '';
      this.active = siniestro.active ?? '';
    } else {
      this.isEditing = false;
      this.editingId = null;
      this.limpiarFormulario();
    }
    this.showModal = true;
  }

  closeModal() {
    this.limpiarFormulario();
    this.isEditing = false;
    this.editingId = null;
    this.showModal = false;
  }

  openDeleteModal(siniestro: any) {
    this.selectedSiniestroId = siniestro.id;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.selectedSiniestroId = null;
    this.showDeleteModal = false;
  }

  onOverlayClick(event: MouseEvent, closeFn: () => void) {
    const target = event.target as HTMLElement | null;
    if (target?.classList.contains('modal-overlay')) {
      closeFn();
    }
  }
}
