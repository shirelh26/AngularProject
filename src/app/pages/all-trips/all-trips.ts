import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TripCardComponent } from '../../components/trip-card/trip-card';
import { ApiService } from '../../core/services/api';
import { Trip } from '../../core/models/trip';

@Component({
  selector: 'app-all-trips',
  standalone: true,
  imports: [CommonModule, FormsModule, TripCardComponent],
  templateUrl: './all-trips.html',
  styleUrls: ['./all-trips.css']
})
export class AllTripsComponent implements OnInit {
  allTrips: Trip[] = [];
  filteredTrips: Trip[] = [];
  
  searchText: string = '';
  maxPrice: number | null = null;
  priceSortOrder: string = ''; 
  dateSortOrder: string = '';  

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.api.get<Trip[]>('trips').subscribe(data => {
      this.allTrips = data;
      this.applyFilters();
    });
  }

  applyFilters() {
    let temp = this.allTrips.filter(t => {
      const search = this.searchText.toLowerCase();
      const matchesText = t.name?.toLowerCase().includes(search) || 
                          t.destination?.toLowerCase().includes(search);
      
      const matchesPrice = this.maxPrice ? t.price <= this.maxPrice : true;
      
      return matchesText && matchesPrice;
    });

    temp.sort((a, b) => {
      if (this.priceSortOrder) {
        const pDiff = this.priceSortOrder === 'asc' ? a.price - b.price : b.price - a.price;
        if (pDiff !== 0) return pDiff; 
      }

      if (this.dateSortOrder) {
        const parseDate = (dateStr: string) => {
          const parts = dateStr.split('/'); 
          const year = '20' + parts[2];
          const month = parts[1];
          const day = parts[0];
          return new Date(`${year}-${month}-${day}`).getTime();
        };

        const timeA = parseDate(a.startDate);
        const timeB = parseDate(b.startDate);

        return this.dateSortOrder === 'asc' ? timeA - timeB : timeB - timeA;
      }
      
      return 0;
    });

    this.filteredTrips = temp;
    this.cdr.detectChanges(); 
  }

  removeTripFromList(id: string) {
    this.allTrips = this.allTrips.filter(t => t.id !== id);
    this.applyFilters();
  }
}