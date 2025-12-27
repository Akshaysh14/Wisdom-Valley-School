import { Component } from '@angular/core';

@Component({
  selector: 'app-our-team',
  imports: [],
  templateUrl: './our-team.html',
  styleUrl: './our-team.css'
})
export class OurTeam {

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

}
