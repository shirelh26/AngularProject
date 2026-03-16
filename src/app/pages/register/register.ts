import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  newUser = { name: '', email: '', password: '', isAdmin: false };
  showPassword = false;
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  constructor(private auth: AuthService, private router: Router) { }
  onRegister() {
    this.auth.getUsers().subscribe(users => {
      const isDuplicate = users.some(u =>
        u.email === this.newUser.email || u.password === this.newUser.password
      );
      if (isDuplicate) {
        alert('האימייל או הסיסמה כבר תפוסים במערכת!');
      } else {
        this.auth.register(this.newUser).subscribe(() => {
          this.router.navigate(['/login']);
        });
      }
    });
  }
}

