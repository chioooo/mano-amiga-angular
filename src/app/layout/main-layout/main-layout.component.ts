import {Component, OnDestroy, OnInit} from '@angular/core';
import {Router} from "@angular/router";

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent implements OnInit, OnDestroy {

  user: any = null;
  isAdmin = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    document.body.className = 'main-page';

    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
      this.isAdmin = this.user.is_admin === 1;
    } else {
      this.router.navigate(['/login']);
    }
  }

  ngOnDestroy(): void {
    document.body.className = '';
  }

  logout() {
    document.body.className = 'login-register';
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
