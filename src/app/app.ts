import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SearchOverlay } from './shared/search-overlay/search-overlay';
import { FooterComponent } from './shared/footer/footer';
import { Navbar } from './shared/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SearchOverlay, FooterComponent, Navbar, FooterComponent],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('moon-star-automobile');
}
