import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { ContentService } from '../../core/services/content.service';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
import { SearchService } from '../../core/services/search.service';
import { telUrl, whatsappUrl } from '../../core/contact';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly site = inject(ContentService).page<any>('site');
  protected readonly lang = inject(LanguageService);
  protected readonly theme = inject(ThemeService);
  protected readonly search = inject(SearchService);
  protected readonly menuOpen = signal(false);
  protected readonly tel = telUrl;
  protected readonly wa = whatsappUrl;
}