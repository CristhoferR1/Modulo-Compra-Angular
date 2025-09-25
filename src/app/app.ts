import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone:false,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {
  constructor(private router: Router) {}

  get esLanding(): boolean {
    return this.router.url === '/' || this.router.url === '';
  }
}
