

import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {   

  constructor(private router: Router) {}

  handleLogout(event: Event): void {
    event.preventDefault();

    if (confirm('ნამდვილად გსურთ გამოსვლა?')) {
      localStorage.clear();
      this.router.navigate(['/login']);
    }
  }
}