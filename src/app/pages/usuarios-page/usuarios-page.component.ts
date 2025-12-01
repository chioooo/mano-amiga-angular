import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-usuarios-page',
  templateUrl: './usuarios-page.component.html',
  styleUrls: ['./usuarios-page.component.css']
})
export class UsuariosPageComponent implements OnInit {

  usuarios: any[] = [];

  showModal = false;
  showDeleteModal = false;
  usuarioIdToDelete: number | null = null;

  isEditing = false;
  editingId: number | null = null;

  fullName = '';
  username = '';
  password = '';
  isAdmin: number = 0;
  siniestroId: number | null = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.api.get('usuarios_list.php').subscribe({
      next: (res: any) => this.usuarios = res,
      error: err => console.error('Error al cargar usuarios', err)
    });
  }

  limpiarFormulario() {
    this.fullName = '';
    this.username = '';
    this.password = '';
    this.isAdmin = 0;
    this.siniestroId = null;
  }

  openModal(usuario: any = null) {
    if (usuario) {
      this.isEditing = true;
      this.editingId = usuario.id;
      this.fullName = usuario.full_name;
      this.username = usuario.username;
      this.isAdmin = usuario.is_admin;
      this.siniestroId = usuario.siniestro_id;
    } else {
      this.isEditing = false;
      this.editingId = null;
      this.limpiarFormulario();
    }
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.isEditing = false;
    this.editingId = null;
    this.limpiarFormulario();
  }

  openDeleteModal(usuario: any) {
    this.usuarioIdToDelete = usuario.id;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.usuarioIdToDelete = null;
    this.showDeleteModal = false;
  }

  editarUsuario() {
    const formData = new FormData();
    formData.append('id', this.editingId!.toString());
    formData.append('full_name', this.fullName);
    formData.append('username', this.username);
    if (this.password) formData.append('password', this.password);
    formData.append('is_admin', this.isAdmin.toString());

    this.api.post('usuarios_update.php', formData).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          alert('Usuario actualizado correctamente');
          this.closeModal();
          this.cargarUsuarios();
        } else {
          alert(res.message);
        }
      },
      error: () => alert('Error al editar usuario')
    });
  }

  eliminarUsuario() {
    const formData = new FormData();
    formData.append('id', this.usuarioIdToDelete!.toString());

    this.api.post('usuarios_delete.php', formData).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          this.cargarUsuarios();
          this.closeDeleteModal();
        } else {
          alert(res.message);
        }
      },
      error: () => alert('Error al eliminar usuario')
    });
  }

  onOverlayClick(event: MouseEvent, closeFn: () => void) {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      closeFn();
    }
  }
}
