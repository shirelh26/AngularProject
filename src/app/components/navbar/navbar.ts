import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {


  constructor(
    public auth: AuthService,
    private router: Router
  ) { }

  onLogout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}