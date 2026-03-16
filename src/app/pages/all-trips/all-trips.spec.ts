import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripService } from '../../core/services/trip';
import { Trip } from '../../core/models/trip';
import { TripCardComponent } from '../../components/trip-card/trip-card';

@Component({
  selector: 'app-all-trips',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './all-trips.html',
  styleUrls: ['./all-trips.css']
})
export class AllTripsComponent implements OnInit {
  trips: Trip[] = []; 

  constructor(private tripService: TripService) {}

  ngOnInit() {
    this.tripService.getAllTrips().subscribe(data => {
      this.trips = data;
    });
  }
}