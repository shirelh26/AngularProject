import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { HomeComponent } from './pages/home/home';
import { AllTripsComponent } from './pages/all-trips/all-trips';
import { MyTripsComponent } from './pages/my-trips/my-trips';
import { TripDetailsComponent } from './pages/trip-details/trip-details';
import { AddTripComponent } from './pages/add-trip/add-trip';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { 
    path: 'home', 
    component: HomeComponent,
    children: [
      { path: 'all-trips', component: AllTripsComponent },
      { path: 'my-trips', component: MyTripsComponent },
      { path: 'trip-details/:id', component: TripDetailsComponent },
      { path: 'add-trip', component: AddTripComponent },
          { path: 'edit-trip/:id', component: AddTripComponent } 

    ]
  },
  { path: '**', redirectTo: 'login' }
];