
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { SearchService, SearchHit } from '../../core/services/search.service';

@Component({
  selector: 'app-search-overlay',
  standalone: true,
  imports: [],
  templateUrl: './search-overlay.html',
  styleUrl: './search-overlay.scss',
})
export class SearchOverlay {

  protected readonly search = inject(SearchService);

  private readonly router = inject(Router);

  selectResult(hit: SearchHit): void {
    this.router.navigateByUrl(hit.route);

    this.search.close();
  }

  closeSearch(): void {
    this.search.close();
  }

  updateQuery(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.search.query.set(input.value);
  }
}