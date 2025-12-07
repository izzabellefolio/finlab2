import { Routes } from '@angular/router';
import { DailyComponent } from './daily/daily';
import { RabiesComponent } from './rabies/rabies';
import { WaterComponent } from './water/water';

export const routes: Routes = [
  { path: 'daily', component: DailyComponent },
  { path: 'rabies', component: RabiesComponent },
  { path: 'water', component: WaterComponent },
  { path: '', redirectTo: '/daily', pathMatch: 'full' }
];
