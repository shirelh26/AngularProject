import { Injectable } from '@angular/core';
import { ApiService } from './api';
import { Trip } from '../models/trip';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TripService {
  constructor(private api: ApiService) {}

  getAllTrips(): Observable<Trip[]> {
    return this.api.get<Trip[]>('trips');
  }

  getTripById(id: string): Observable<Trip> {
    return this.api.get<Trip>(`trips/${id}`);
  }
}