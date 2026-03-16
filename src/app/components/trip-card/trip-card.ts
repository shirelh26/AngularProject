import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Trip } from '../../core/models/trip';
import { AuthService } from '../../core/services/auth';
import { ApiService } from '../../core/services/api';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './trip-card.html',
  styleUrls: ['./trip-card.css']
})
export class TripCardComponent {
  @Input() trip!: Trip;
  @Output() tripDeleted = new EventEmitter<string>(); 

  constructor(
    public auth: AuthService, 
    private api: ApiService,
    private router: Router
  ) {}

  onDelete() {
    this.api.get<any[]>('bookings').subscribe(bookings => {
      const hasBookings = bookings.some(b => String(b.tripId) === String(this.trip.id));

      if (hasBookings) {
        alert('לא ניתן למחוק טיול שיש לו כבר נרשמים!');
      } else {
        if (confirm('האם אתה בטוח שברצונך למחוק את הטיול?')) {
          this.api.delete<any>('trips', this.trip.id).subscribe({
            next: () => {
              this.tripDeleted.emit(this.trip.id);
            },
            error: () => alert('שגיאה במחיקת הטיול')
          });
        }
      }
    });
  }

  onEdit() {
    this.api.get<any[]>('bookings').subscribe(bookings => {
      const hasBookings = bookings.some(b => String(b.tripId) === String(this.trip.id));
      if (hasBookings) {
        alert('לא ניתן לערוך טיול שיש לו כבר נרשמים!');
      } else {
        this.router.navigate(['/home/edit-trip', this.trip.id]);
      }
    });
  }


}


