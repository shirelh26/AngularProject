import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  name = '';
  password = '';
  errorMsg = '';
  showPassword = false;
  constructor(
    private auth: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }
  onInputChange() {
    if (this.errorMsg) {
      this.errorMsg = '';
    }
  }
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  submitLogin() {
    this.errorMsg = '';
    this.auth.login(this.name, this.password).subscribe({
      next: () => {
        if (this.auth.getCurrentUser()) {
          this.router.navigate(['/home']);
        } else {
          this.errorMsg = 'פרטים לא נכונים, נסי שוב.';
          this.cdr.detectChanges();
        }
      },
      error: () => {
        this.errorMsg = 'אירעה שגיאה בחיבור לשרת.';
        this.cdr.detectChanges();
      }
    });
  }
}
