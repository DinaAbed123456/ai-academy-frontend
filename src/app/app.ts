import { Component } from '@angular/core';
import { ComingSoonComponent } from './shared/coming-soon/coming-soon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ComingSoonComponent],
  template: `<app-coming-soon></app-coming-soon>`
})
export class AppComponent {}

