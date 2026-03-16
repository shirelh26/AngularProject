import { Injectable } from '@angular/core';
import { ApiService } from './api';
import { Booking } from '../models/booking';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BookingService {
  constructor(private api: ApiService) { }


  getAllBookings(): Observable<Booking[]> {
    return this.api.get<Booking[]>('bookings');
  }


  createBooking(booking: Partial<Booking>): Observable<Booking> {
    return this.api.post<Booking>('bookings', booking);
  }

  getUserBookings(userId: string): Observable<Booking[]> {
    return this.api.get<Booking[]>(`bookings?userId=${userId}`);
  }

  cancelBooking(id: string): Observable<any> {
    return this.api.delete('bookings', id);
  }

}




