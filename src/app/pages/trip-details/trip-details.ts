import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TripService } from '../../core/services/trip';
import { BookingService } from '../../core/services/booking';
import { Trip } from '../../core/models/trip';

@Component({
  selector: 'app-trip-details',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './trip-details.html',
  styleUrls: ['./trip-details.css']
})
export class TripDetailsComponent implements OnInit {
  trip: Trip | null = null;
  peopleCount: number = 1;
  isAlreadyBooked: boolean = false; 
  showSuccessMessage: boolean = false;
  totalRegistered: number = 0;

  constructor(
    private route: ActivatedRoute,
    private tripService: TripService,
    private bookingService: BookingService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    const userData = localStorage.getItem('user');
    const currentUser = userData ? JSON.parse(userData) : null;

    if (id) {
      this.tripService.getAllTrips().subscribe(trips => {
        this.trip = trips.find(t => String(t.id) === String(id)) || null;
        
        if (this.trip) {
          this.bookingService.getAllBookings().subscribe(bookings => {
            const tripBookings = bookings.filter(b => String(b.tripId) === String(id));
            this.totalRegistered = tripBookings.reduce((sum, b) => sum + (Number(b.people) || 0), 0);
            
            if (currentUser) {
              this.isAlreadyBooked = tripBookings.some(b => String(b.userId) === String(currentUser.id));
            }
            this.cdr.detectChanges();
          });
        }
      });
    }
  }

  goBack() {
    this.router.navigate(['/home/all-trips']);
  }

book() {
  const userData = localStorage.getItem('user');
  if (userData && this.trip) {
    const user = JSON.parse(userData);
    
    this.showSuccessMessage = true;
    this.isAlreadyBooked = true;

    const bookingData = {
      tripId: Number(this.trip.id), 
      userId: user.id,
      people: this.peopleCount
    };

    this.bookingService.createBooking(bookingData).subscribe({
      next: () => {
        console.log('ההזמנה נשמרה בהצלחה');
      },
      error: (err) => {
        console.error('Booking error:', err);
        this.showSuccessMessage = false;
        this.isAlreadyBooked = false;
      }
    });
  }
}


}