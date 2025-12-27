import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './policies.html',
  styleUrl: './policies.css'
})
export class Policies {

  mobileNavOpen: boolean = false;

  toggleMobileNav() {
    this.mobileNavOpen = !this.mobileNavOpen;
  }

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

}
