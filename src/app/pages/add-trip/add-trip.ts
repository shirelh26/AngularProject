import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../core/services/api';
import { Trip } from '../../core/models/trip';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-trip.html',
  styleUrls: ['./add-trip.css']
})
export class AddTripComponent implements OnInit {
  trip: Trip = this.getEmptyTrip();
  isEditMode = false;

  constructor(
    private api: ApiService, 
    private router: Router, 
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    console.log("The ID from URL is:", id); 
    
    if (id) {
      this.isEditMode = true;
      this.api.get<Trip>(`trips/${id}`).subscribe({
        next: (data) => {
          this.trip = data;
          
          this.cdr.detectChanges(); 
        },
        error: () => this.router.navigate(['/home/all-trips'])
      });
    }
  }

  private getEmptyTrip(): Trip {
    return { name: '', destination: '', startDate: '', endDate: '', price: 0, description: '', image: '' } as Trip;
  }

  onSubmit() {
    const request = this.isEditMode 
      ? this.api.put<Trip>(`trips/${this.trip.id}`, this.trip)
      : this.api.post<Trip>('trips', this.trip);

    request.subscribe({
      next: () => this.router.navigate(['/home/all-trips']),
      error: () => alert('שגיאה בשמירה')
    });
  }
}