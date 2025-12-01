import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent implements OnInit {

  username = '';
  password = '';
  error = '';

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    document.body.className = 'login-register';
  }

  login(event: Event): void {
    event.preventDefault();

    this.api.post('login.php', {
      username: this.username,
      password: this.password
    }).subscribe({
      next: (response: any) => {
        if (response.status === 'success') {
          document.body.className = 'main-page';

          localStorage.setItem('user', JSON.stringify(response.user));

          this.router.navigate(['/app']);
        } else {
          this.error = response.message || 'Credenciales incorrectas';
        }
      },
      error: () => {
        this.error = 'Error de conexión con el servidor';
      }
    });
  }
}
