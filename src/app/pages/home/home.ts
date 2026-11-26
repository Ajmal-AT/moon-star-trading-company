import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContentService } from '../../core/services/content.service';
import { SearchService } from '../../core/services/search.service';
import { whatsappUrl } from '../../core/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  private readonly content = inject(ContentService);

  protected readonly search = inject(SearchService);

  protected readonly home = this.content.page<any>('home');

  protected readonly site = this.content.page<any>('site');

  protected readonly searchText = signal('');

  protected readonly heroImageFailed = signal(false);

  protected readonly wa = whatsappUrl;

  onSearch(event: Event): void {
    event.preventDefault();

    const query = this.searchText().trim();

    this.search.open(query);
  }

  openWhatsApp(): void {
    const site = this.site();

    if (!site?.whatsapp) {
      return;
    }

    const url = this.wa(
      site.whatsapp,
      site.whatsappGreeting || 'Hello Moon Star, I need a quote.'
    );

    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
