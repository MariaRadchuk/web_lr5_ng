import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { ArrayOneComponent } from './array-one/array-one';
import { ArrayTwoComponent } from './array-two/array-two';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'one', component: ArrayOneComponent },
  { path: 'two', component: ArrayTwoComponent },
];