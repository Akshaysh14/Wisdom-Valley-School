import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

}
