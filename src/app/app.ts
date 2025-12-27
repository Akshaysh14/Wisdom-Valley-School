import { CommonModule } from '@angular/common';
import { Component, NgModule, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Policies } from './@pages/policies/policies';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  protected readonly title = signal('fusion-angular-tailwind-starter');

  mobileNavOpen: boolean = false;

  toggleMobileNav() {
    this.mobileNavOpen = !this.mobileNavOpen;
  }

}
