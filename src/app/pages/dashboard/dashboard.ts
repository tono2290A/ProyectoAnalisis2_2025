import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatButtonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent {
  usuario = localStorage.getItem('usuarioNombre') || 'Invitado';

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('usuarioNombre');
    this.router.navigate(['/login']);
  }

  isChildRoute(): boolean {
    return this.router.url !== '/dashboard' && !this.router.url.includes('/dashboard/inicio');
  }
}
