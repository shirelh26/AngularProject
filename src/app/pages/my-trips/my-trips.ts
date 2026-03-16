import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; 
import { BookingService } from '../../core/services/booking';
import { TripService } from '../../core/services/trip';
import { Booking } from '../../core/models/booking';

@Component({
  selector: 'app-my-trips',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-trips.html',
  styleUrls: ['./my-trips.css']
})
export class MyTripsComponent implements OnInit {
  myBookings: any[] = [];

  constructor(
    private bookingService: BookingService,
    private tripService: TripService,
    private cdr: ChangeDetectorRef,
    private router: Router 
  ) { }

  ngOnInit() {
    this.loadUserBookings();
  }

  loadUserBookings() {
    const userData = localStorage.getItem('user');
    const user = userData ? JSON.parse(userData) : null;

    if (user && user.id) {
      this.bookingService.getAllBookings().subscribe((allBookings: Booking[]) => {
        const userBookings = allBookings.filter(b => String(b.userId) === String(user.id));

        this.tripService.getAllTrips().subscribe(allTrips => {
          this.myBookings = userBookings.map((b: any) => {
            const tripDetails = allTrips.find(t => String(t.id) === String(b.tripId));
            return { ...b, tripDetails };
          });
          this.cdr.detectChanges();
        });
      });
    }
  }

  viewTrip(tripId: any) {
    if (tripId) {
      this.router.navigate(['/home/trip-details', tripId]);
    }
  }

  cancel(id: string) {
    if (confirm('האם לבטל את ההזמנה?')) {
      this.bookingService.cancelBooking(id).subscribe({
        next: () => {
          this.myBookings = [...this.myBookings.filter(b => String(b.id) !== String(id))];
          this.cdr.detectChanges(); 
        },
        error: () => {
          alert('אופס, היתה שגיאה בביטול. נסי שוב.');
        }
      });
    }
  }
}