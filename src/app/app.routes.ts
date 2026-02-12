import { Routes } from '@angular/router';
import { ComingSoonComponent } from './shared/coming-soon/coming-soon';

export const routes: Routes = [
  { path: '', component: ComingSoonComponent },
  { path: 'courses', component: ComingSoonComponent },
  { path: 'trainers', component: ComingSoonComponent },
  { path: 'resources', component: ComingSoonComponent },
  { path: 'blog', component: ComingSoonComponent },
  { path: 'events', component: ComingSoonComponent },
  { path: 'corporate', component: ComingSoonComponent },
  { path: 'contact', component: ComingSoonComponent },
];


