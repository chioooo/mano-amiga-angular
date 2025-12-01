import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-register-page',
  templateUrl: './register-page.component.html',
  styleUrls: ['./register-page.component.css']
})
export class RegisterPageComponent implements OnInit {

  fullname = '';
  username = '';
  password = '';
  message = '';

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    document.body.className = 'login-register';
  }

  register(event: Event): void {
    event.preventDefault();

    this.api.post('register.php', {
      fullname: this.fullname,
      username: this.username,
      password: this.password
    }).subscribe({
      next: (response: any) => {
        this.message = response.message;

        if (response.status === 'success') {
          alert('Cuenta creada correctamente.');
          this.router.navigate(['/login']);
        } else {
          alert(response.message || 'No se pudo crear la cuenta.');
        }
      },
      error: (err) => {
        console.error(err);
        this.message = 'Error de conexión con el servidor';
      }
    });
  }

}
